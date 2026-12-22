'use strict'
const { execFile } = require('child_process')
const path = require('path')
const { haversineKm, slerp, pointInPolygon } = require('./geo')
const { getAlerts } = require('./awc')
const { segmentText, overallText } = require('./templates')
const airports = require('../data/airports.json')
// airports.json rows: [iata, city, name, country, lat, lon] — OurAirports (public domain)
const byIata = {}
for (const r of airports) byIata[r[0]] = { iata: r[0], city: r[1], name: r[2], country: r[3], lat: r[4], lon: r[5] }

const SEGMENTS = 8
const SAMPLES_PER_SEGMENT = 5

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

function tiLevel(ti) { // Ellrod TI thresholds (10^-7 s^-2), conservative
  if (ti == null) return 0
  if (ti < 4) return 0
  if (ti < 9) return 1
  return 2
}
function edrLevel(edr) { // EDR^(1/3): ~0.1-0.2 light, >=0.25 moderate-ish; conservative
  if (edr == null) return 0
  if (edr < 0.12) return 0
  if (edr < 0.28) return 1
  return 2
}
const LEVEL_NAMES = ['smooth', 'light', 'moderate']
const inConus = p => p.lat >= 24 && p.lat <= 50 && p.lon >= -125 && p.lon <= -66

async function buildBriefing({ origin, dest, departure }) {
  const o = byIata[String(origin || '').toUpperCase()]
  const d = byIata[String(dest || '').toUpperCase()]
  if (!o || !d) throw Object.assign(new Error('unknown airport code'), { status: 400 })
  if (o.iata === d.iata) throw Object.assign(new Error('origin and destination must differ'), { status: 400 })
  const dep = new Date(departure)
  if (isNaN(dep)) throw Object.assign(new Error('invalid departure time'), { status: 400 })

  const distKm = haversineKm(o, d)
  const durationMin = Math.round(distKm / 800 * 60 + 35) // ~800 km/h + climb/descent allowance
  const midTime = new Date(dep.getTime() + durationMin * 30000) // midpoint for model valid time

  // sample points along great circle
  const total = SEGMENTS * SAMPLES_PER_SEGMENT
  const points = []
  for (let i = 0; i < total; i++) points.push(slerp(o, d, (i + 0.5) / total))

  const hoursAhead = (dep - Date.now()) / 3600000
  const useGtg = inConus(o) && inConus(d) && hoursAhead <= 18 && hoursAhead >= -3

  const [alerts, gfs, gtg] = await Promise.all([
    getAlerts(),
    runWorker('gfs', midTime.toISOString(), points),
    useGtg ? runWorker('gtg', midTime.toISOString(), points) : Promise.resolve(null)
  ])

  const gfsOk = gfs && !gfs.error && Array.isArray(gfs.points)
  const gtgOk = gtg && !gtg.error && Array.isArray(gtg.points)
  if (!gfsOk && !gtgOk) {
    throw Object.assign(new Error('weather data temporarily unavailable'), { status: 503 })
  }

  const segments = []
  for (let s = 0; s < SEGMENTS; s++) {
    const idx = []
    for (let k = 0; k < SAMPLES_PER_SEGMENT; k++) idx.push(s * SAMPLES_PER_SEGMENT + k)
    // segment level: 75th-percentile-ish (2nd highest of 5) — smoothing, no single-point spike
    const levels = idx.map(i => {
      const fromGtg = gtgOk ? edrLevel(gtg.points[i] && gtg.points[i].edr) : null
      const fromGfs = gfsOk ? tiLevel(gfs.points[i] && gfs.points[i].ti) : null
      return fromGtg != null ? fromGtg : (fromGfs ?? 0)
    }).sort((a, b) => b - a)
    let level = levels[1] ?? levels[0] ?? 0

    const segPoints = idx.map(i => points[i])
    const mid = segPoints[Math.floor(segPoints.length / 2)]
    const wind = gfsOk ? Math.max(...idx.map(i => (gfs.points[i] && gfs.points[i].wind250kt) || 0)) : null

    // SIGMET/G-AIRMET intersection (turbulence-relevant hazards)
    const hits = [...alerts.sigmet, ...alerts.gairmet].filter(a =>
      /TURB|MTW|TS/i.test(a.hazard || '') &&
      segPoints.some(p => pointInPolygon(p, a.coords)))
    const sigmetHit = hits.length > 0
    if (sigmetHit && level < 1) level = 1 // advisory present: at least light, never fake-severe

    const startMin = Math.round(durationMin * s / SEGMENTS)
    const endMin = Math.round(durationMin * (s + 1) / SEGMENTS)
    const phase = s === 0 ? 'climb' : s === SEGMENTS - 1 ? 'descent' : 'cruise'
    const cause = sigmetHit ? 'sigmet'
      : level === 0 ? 'smooth'
      : phase !== 'cruise' ? phase
      : (wind && wind >= 90) ? 'jetstream' : 'general'
    const levelName = LEVEL_NAMES[level]
    segments.push({
      index: s, phase,
      fromMinute: startMin, toMinute: endMin,
      startsAt: new Date(dep.getTime() + startMin * 60000).toISOString(),
      endsAt: new Date(dep.getTime() + endMin * 60000).toISOString(),
      level: levelName,
      lat: +mid.lat.toFixed(2), lon: +mid.lon.toFixed(2),
      wind250kt: wind,
      advisory: sigmetHit ? hits.map(h => ({ kind: h.kind, hazard: h.hazard, fir: h.firId })) : [],
      ...segmentText(levelName, cause)
    })
  }

  const worstIdx = segments.reduce((a, s, i) => LEVEL_NAMES.indexOf(s.level) > LEVEL_NAMES.indexOf(segments[a].level) ? i : a, 0)
  const worst = segments[worstIdx]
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
        pirepCount3h: alerts.pirepCount, stale: alerts.stale }
    ].filter(Boolean),
    estimate: !gtgOk, // global layer is a model estimate; label it
    estimateNote: gtgOk
      ? 'Based on NOAA official turbulence guidance and aviation advisories. A forecast, not a promise.'
      : 'Model estimate from global weather data plus official advisories. A forecast, not a promise.',
    updatedAt: new Date().toISOString(),
    alertsStale: alerts.stale
  }
}
module.exports = { buildBriefing, byIata }
