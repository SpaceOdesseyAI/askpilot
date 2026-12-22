'use strict'
// NOAA Aviation Weather Center free API (no key). Cached in memory + disk;
// stale-cache fallback on fetch failure. Respect ~100 req/min: we fetch
// at most once per TTL per dataset for all users (in-flight coalesced).
const fs = require('fs'); const path = require('path')
const CACHE_DIR = process.env.ASKPILOT_CACHE || path.join(__dirname, '..', 'cache')
fs.mkdirSync(CACHE_DIR, { recursive: true })
const TTL_MS = 10 * 60 * 1000
const MAX_BYTES = 32 * 1024 * 1024
const mem = {}
const inflight = {}

const ENDPOINTS = {
  isigmet: 'https://aviationweather.gov/api/data/isigmet?format=json',
  airsigmet: 'https://aviationweather.gov/api/data/airsigmet?format=json',
  gairmet: 'https://aviationweather.gov/api/data/gairmet?format=json',
  pirep: 'https://aviationweather.gov/api/data/pirep?format=json&age=3&bbox=24,-125,50,-66'
}

async function fetchDataset(name) {
  const now = Date.now()
  const file = path.join(CACHE_DIR, `awc_${name}.json`)
  try {
    const res = await fetch(ENDPOINTS[name], { headers: { 'User-Agent': 'AskPilot/1.0' },
      signal: AbortSignal.timeout(20000) })
    if (!res.ok) throw new Error('AWC ' + res.status)
    const text = await res.text()
    if (text.length > MAX_BYTES) throw new Error('AWC response too large')
    const data = JSON.parse(text)
    // Empty array is legitimate (no advisories); anything non-array is an
    // upstream error payload and must not displace good cached data.
    if (!Array.isArray(data)) throw new Error('AWC unexpected payload shape')
    mem[name] = { data, at: now }
    try { // atomic-ish disk cache; failure here must not fail the request
      const tmp = `${file}.${process.pid}.tmp`
      fs.writeFileSync(tmp, JSON.stringify({ at: now, data }))
      fs.renameSync(tmp, file)
    } catch { /* memory cache still serves */ }
    return { data, stale: false, fetchedAt: now }
  } catch (e) {
    if (mem[name]) return { data: mem[name].data, stale: true, fetchedAt: mem[name].at }
    try {
      const saved = JSON.parse(fs.readFileSync(file, 'utf8'))
      if (saved && Array.isArray(saved.data)) {
        mem[name] = saved
        return { data: saved.data, stale: true, fetchedAt: saved.at }
      }
    } catch { /* corrupt/missing disk cache = cache miss, never fatal */ }
    return { data: [], stale: true, fetchedAt: null, error: String(e.message || e) }
  }
}

function getDataset(name) {
  const now = Date.now()
  if (mem[name] && now - mem[name].at < TTL_MS) {
    return Promise.resolve({ data: mem[name].data, stale: false, fetchedAt: mem[name].at })
  }
  if (!inflight[name]) {
    inflight[name] = fetchDataset(name).finally(() => { delete inflight[name] })
  }
  return inflight[name]
}

async function getAlerts() {
  const [isig, air, gair, pirep] = await Promise.all(
    ['isigmet', 'airsigmet', 'gairmet', 'pirep'].map(getDataset))
  const norm = (arr, kind) => (Array.isArray(arr) ? arr : [])
    .filter(r => r && typeof r === 'object')
    .map(r => ({
      kind,
      hazard: r.hazard || r.product || '',
      severity: r.severity || '',
      firId: r.firId || r.firName || '',
      baseFt: r.base ?? r.altitudeLow1 ?? null,
      topFt: r.top ?? r.altitudeHi1 ?? null,
      validFrom: r.validTimeFrom || r.issueTime || null,
      validTo: r.validTimeTo || r.expireTime || null,
      coords: r.coords || []
    })).filter(r => Array.isArray(r.coords) && r.coords.length >= 3)
  return {
    sigmet: [...norm(isig.data, 'SIGMET'), ...norm(air.data, 'SIGMET')],
    gairmet: norm(gair.data, 'G-AIRMET'),
    pirepCount: Array.isArray(pirep.data) ? pirep.data.length : 0,
    stale: isig.stale || air.stale || gair.stale,
    fetchedAt: Math.max(isig.fetchedAt || 0, air.fetchedAt || 0, gair.fetchedAt || 0) || null
  }
}
module.exports = { getAlerts, getDataset }
