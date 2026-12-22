'use strict'
const { execFile } = require('child_process')
const path = require('path')
const { haversineKm, slerp, pointInPolygon } = require('./geo')
const { getAlerts } = require('./awc')
const { segmentText, overallText } = require('./templates')
const airports = require('../data/airports.json')
// airports.json rows: [iata, city, name, country, lat, lon] — OurAirports (public domain)
const byIata = Object.create(null) // no inherited keys ('constructor' etc.)
for (const r of airports) byIata[r[0]] = { iata: r[0], city: r[1], name: r[2], country: r[3], lat: r[4], lon: r[5] }

const SEGMENTS = 8
const SAMPLES_PER_SEGMENT = 5
// Supported departure window: GFS forecast hours reach ~120h from cycle;
// beyond that there is no data to brief from, so say so instead of 503-ing.
const DEP_MIN_H = -6, DEP_MAX_H = 120

function runWorker(mode, validISO, points) {
  return new Promise((resolve) => {
    const pts = points.map(p => `${p.lat.toFixed(3)},${p.lon.toFixed(3)}`).join(';')
    execFile(process.env.PYTHON_BIN || 'python3',
      [path.join(__dirname, '..', 'worker', 'grib_worker.py'), mode, '--valid', validISO, '--points', pts],
      { timeout: 120000, maxBuffer: 4 * 1024 * 1024 },
      (err, stdout) => {
        try { resolve(JSON.parse(stdout.trim().split('\n').pop())) }
        catch { resolve({ error: String(err && err.message || 'worker failed') }) }
      })
  })
}

// Missing/invalid sample -> null (unavailable), never silently 'smooth'.
function tiLevel(ti) { // Ellrod TI thresholds (10^-7 s^-2), conservative
  if (!Number.isFinite(ti) || ti < 0 || ti > 1000) return null
  if (ti < 4) return 0
  if (ti < 9) return 1
  return 2
}
function edrLevel(edr) { // EDR^(1/3): ~0.1-0.2 light, >=0.25 moderate-ish; conservative
  if (!Number.isFinite(edr) || edr < 0 || edr > 2) return null
  if (edr < 0.12) return 0
  if (edr < 0.28) return 1
  return 2
}
const LEVEL_NAMES = ['smooth', 'light', 'moderate']
const inConus = p => p.lat >= 24 && p.lat <= 50 && p.lon >= -125 && p.lon <= -66

// Worker output is only trusted with the exact sample count requested;
// per-sample values are range-checked in tiLevel/edrLevel.
function workerOk(w, total) {
  return !!(w && !w.error && Array.isArray(w.points) && w.points.length === total &&
    w.points.every(p => p && typeof p === 'object'))
}

// AWC validity fields arrive as epoch s/ms or ISO strings depending on
// dataset; unparseable -> null -> advisory kept (never dropped on a guess).
function alertTimeMs(v) {
  if (v == null) return null
  if (typeof v === 'number') return v > 1e12 ? v : v > 1e9 ? v * 1000 : null
  const t = Date.parse(v)
  return isNaN(t) ? null : t
}
function advisoryApplies(a, segStartMs, segEndMs) {
  const from = alertTimeMs(a.validFrom), to = alertTimeMs(a.validTo)
  if (to != null && to < segStartMs) return false // expired before segment
  if (from != null && from > segEndMs) return false // starts after segment
  // Altitude filter only when values are unambiguously feet (not FL units):
  // an advisory topping out below FL180 does not describe cruise.
  const top = Number(a.topFt), base = Number(a.baseFt)
  if (Number.isFinite(top) && top > 1000 && top < 18000) return false
  if (Number.isFinite(base) && base > 1000 && base > 45000) return false
  return true
}

async function buildBriefing({ origin, dest, departure }) {
  const o = byIata[String(origin || '').toUpperCase()]
  const d = byIata[String(dest || '').toUpperCase()]
  if (!o || !d) throw Object.assign(new Error('unknown airport code'), { status: 400 })
  if (o.iata === d.iata) throw Object.assign(new Error('origin and destination must differ'), { status: 400 })
  // Strict ISO8601 with explicit timezone: a naive timestamp would be read
  // in server-local time and silently shift the forecast by hours.
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})$/.test(String(departure || ''))) {
    throw Object.assign(new Error('departure must be ISO8601 with timezone'), { status: 400 })
  }
  const dep = new Date(departure)
  if (isNaN(dep)) throw Object.assign(new Error('invalid departure time'), { status: 400 })
  const hoursAhead = (dep - Date.now()) / 3600000
  if (hoursAhead < DEP_MIN_H || hoursAhead > DEP_MAX_H) {
    throw Object.assign(new Error(
      `briefing available from ${-DEP_MIN_H}h before to ${DEP_MAX_H}h after departure`), { status: 400 })
  }

  const distKm = haversineKm(o, d)
  const durationMin = Math.round(distKm / 800 * 60 + 35) // ~800 km/h + climb/descent allowance
  const midTime = new Date(dep.getTime() + durationMin * 30000) // midpoint for model valid time

  // sample points along great circle
  const total = SEGMENTS * SAMPLES_PER_SEGMENT
  const points = []
  for (let i = 0; i < total; i++) points.push(slerp(o, d, (i + 0.5) / total))

  // GTG eligibility on the model valid time (midpoint), not departure:
  // a long flight departing inside 18h can midpoint outside GTG range.
  const midHoursAhead = (midTime - Date.now()) / 3600000
  const useGtg = inConus(o) && inConus(d) && midHoursAhead <= 18 && midHoursAhead >= -3

  const [alerts, gfs, gtg] = await Promise.all([
    getAlerts(),
    runWorker('gfs', midTime.toISOString(), points),
    useGtg ? runWorker('gtg', midTime.toISOString(), points) : Promise.resolve(null)
  ])

  const gfsOk = workerOk(gfs, total)
  const gtgOk = workerOk(gtg, total)
  if (!gfsOk && !gtgOk) {
    throw Object.assign(new Error('weather data temporarily unavailable'), { status: 503 })
  }

  const segments = []
  let gtgSamplesUsed = 0
  for (let s = 0; s < SEGMENTS; s++) {
    const idx = []
    for (let k = 0; k < SAMPLES_PER_SEGMENT; k++) idx.push(s * SAMPLES_PER_SEGMENT + k)
    const startMin = Math.round(durationMin * s / SEGMENTS)
    const endMin = Math.round(durationMin * (s + 1) / SEGMENTS)
    const segStartMs = dep.getTime() + startMin * 60000
    const segEndMs = dep.getTime() + endMin * 60000
    // Per-sample level: GTG preferred, GFS fills missing GTG cells
    // (incl. points far outside the GTG grid); both missing -> unavailable.
    const levels = idx.map(i => {
      let fromGtg = null
      if (gtgOk) {
        const p = gtg.points[i]
        if (!(Number.isFinite(p.gridDistDeg) && p.gridDistDeg > 0.6)) fromGtg = edrLevel(p.edr)
      }
      const fromGfs = gfsOk ? tiLevel(gfs.points[i].ti) : null
      if (fromGtg != null) gtgSamplesUsed++
      return fromGtg != null ? fromGtg : fromGfs
    }).filter(l => l != null).sort((a, b) => b - a)
    // segment level: 75th-percentile-ish (2nd highest) — smoothing, no
    // single-point spike; null when no sample had data (e.g. polar mask)
    let level = levels.length ? levels[Math.min(1, levels.length - 1)] : null

    const segPoints = idx.map(i => points[i])
    const mid = segPoints[Math.floor(segPoints.length / 2)]
    const winds = gfsOk
      ? idx.map(i => gfs.points[i].wind250kt).filter(w => Number.isFinite(w) && w >= 0 && w <= 400)
      : []
    const wind = winds.length ? Math.max(...winds) : null

    // SIGMET/G-AIRMET intersection (turbulence-relevant hazards, valid for
    // this segment's time window and cruise-relevant altitude)
    const hits = [...alerts.sigmet, ...alerts.gairmet].filter(a =>
      /TURB|MTW|TS/i.test(a.hazard || '') &&
      advisoryApplies(a, segStartMs, segEndMs) &&
      segPoints.some(p => pointInPolygon(p, a.coords)))
    const sigmetHit = hits.length > 0
    if (sigmetHit && (level == null || level < 1)) level = 1 // advisory: at least light, never fake-severe

    const phase = s === 0 ? 'climb' : s === SEGMENTS - 1 ? 'descent' : 'cruise'
    const cause = sigmetHit ? 'sigmet'
      : level == null ? 'unknown'
      : level === 0 ? 'smooth'
      : phase !== 'cruise' ? phase
      : (wind && wind >= 90) ? 'jetstream' : 'general'
    const levelName = level == null ? 'unknown' : LEVEL_NAMES[level]
    segments.push({
      index: s, phase,
      fromMinute: startMin, toMinute: endMin,
      startsAt: new Date(segStartMs).toISOString(),
      endsAt: new Date(segEndMs).toISOString(),
      level: levelName,
      dataAvailable: level != null,
      lat: +mid.lat.toFixed(2), lon: +mid.lon.toFixed(2),
      wind250kt: wind,
      advisory: sigmetHit ? hits.map(h => ({ kind: h.kind, hazard: h.hazard, fir: h.firId })) : [],
      ...segmentText(levelName, cause)
    })
  }

  const known = segments.filter(sg => sg.dataAvailable)
  if (!known.length) { // workers answered but every sample was masked/invalid
    throw Object.assign(new Error('weather data temporarily unavailable'), { status: 503 })
  }
  const worst = known.reduce((a, sg) =>
    LEVEL_NAMES.indexOf(sg.level) > LEVEL_NAMES.indexOf(a.level) ? sg : a, known[0])
  const worstIdx = worst.index
  const bumpiestLabel = worst.phase === 'climb' ? 'the climb after takeoff'
    : worst.phase === 'descent' ? 'the descent before landing'
    : `about ${Math.round(worst.fromMinute / 60 * 10) / 10}–${Math.round(worst.toMinute / 60 * 10) / 10} hours into the flight`

  return {
    route: `${o.iata} → ${d.iata}`,
    origin: o, destination: d,
    departure: dep.toISOString(),
    distanceKm: Math.round(distKm), estimatedDurationMin: durationMin,
    overall: {
      level: worst.level,
      conclusion: overallText(`${o.city} to ${d.city}`, worst.level, bumpiestLabel),
      bumpiestSegment: worstIdx,
      bumpiestWindow: { fromMinute: worst.fromMinute, toMinute: worst.toMinute,
        startsAt: worst.startsAt, endsAt: worst.endsAt }
    },
    segments,
    sources: [
      gtgOk ? { name: gtg.source, cycle: gtg.cycle, forecastHour: gtg.forecastHour } : null,
      gfsOk ? { name: gfs.source, cycle: gfs.cycle, forecastHour: gfs.forecastHour } : null,
      { name: 'NOAA Aviation Weather Center SIGMET/G-AIRMET/PIREP',
        // PIREP feed is CONUS-bbox only; don't present its count on global routes
        pirepCount3h: inConus(o) && inConus(d) ? alerts.pirepCount : null,
        stale: alerts.stale }
    ].filter(Boolean),
    // Estimate unless at least one sample actually came from official GTG
    estimate: gtgSamplesUsed === 0,
    // Weather is sampled once at the flight midpoint for the whole route;
    // segment times show where along the flight, not separate forecast times.
    estimateNote: (gtgSamplesUsed > 0
      ? 'Based on NOAA official turbulence guidance and aviation advisories.'
      : 'Model estimate from global weather data plus official advisories.')
      + ' Conditions sampled at the flight midpoint for the whole route. A forecast, not a promise.',
    updatedAt: new Date().toISOString(),
    alertsStale: alerts.stale
  }
}
module.exports = { buildBriefing, byIata }
