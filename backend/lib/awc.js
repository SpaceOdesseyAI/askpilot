'use strict'
// NOAA Aviation Weather Center free API (no key). Cached in memory + disk;
// stale-cache fallback on fetch failure. Respect ~100 req/min: we fetch
// at most once per TTL per dataset for all users.
const fs = require('fs'); const path = require('path')
const CACHE_DIR = process.env.ASKPILOT_CACHE || path.join(__dirname, '..', 'cache')
fs.mkdirSync(CACHE_DIR, { recursive: true })
const TTL_MS = 10 * 60 * 1000
const mem = {}

const ENDPOINTS = {
  isigmet: 'https://aviationweather.gov/api/data/isigmet?format=json',
  airsigmet: 'https://aviationweather.gov/api/data/airsigmet?format=json',
  gairmet: 'https://aviationweather.gov/api/data/gairmet?format=json',
  pirep: 'https://aviationweather.gov/api/data/pirep?format=json&age=3&bbox=24,-125,50,-66'
}

async function getDataset(name) {
  const now = Date.now()
  if (mem[name] && now - mem[name].at < TTL_MS) return { data: mem[name].data, stale: false, fetchedAt: mem[name].at }
  const file = path.join(CACHE_DIR, `awc_${name}.json`)
  try {
    const res = await fetch(ENDPOINTS[name], { headers: { 'User-Agent': 'AskPilot/1.0' },
      signal: AbortSignal.timeout(20000) })
    if (!res.ok) throw new Error('AWC ' + res.status)
    const data = await res.json()
    mem[name] = { data, at: now }
    fs.writeFileSync(file, JSON.stringify({ at: now, data }))
    return { data, stale: false, fetchedAt: now }
  } catch (e) {
    if (mem[name]) return { data: mem[name].data, stale: true, fetchedAt: mem[name].at }
    if (fs.existsSync(file)) {
      const saved = JSON.parse(fs.readFileSync(file, 'utf8'))
      mem[name] = saved
      return { data: saved.data, stale: true, fetchedAt: saved.at }
    }
    return { data: [], stale: true, fetchedAt: null, error: String(e.message || e) }
  }
}

async function getAlerts() {
  const [isig, air, gair, pirep] = await Promise.all(
    ['isigmet', 'airsigmet', 'gairmet', 'pirep'].map(getDataset))
  const norm = (arr, kind) => (Array.isArray(arr) ? arr : []).map(r => ({
    kind,
    hazard: r.hazard || r.product || '',
    severity: r.severity || '',
    firId: r.firId || r.firName || '',
    baseFt: r.base ?? r.altitudeLow1 ?? null,
    topFt: r.top ?? r.altitudeHi1 ?? null,
    validTo: r.validTimeTo || r.expireTime || null,
    coords: r.coords || []
  })).filter(r => r.coords && r.coords.length >= 3)
  return {
    sigmet: [...norm(isig.data, 'SIGMET'), ...norm(air.data, 'SIGMET')],
    gairmet: norm(gair.data, 'G-AIRMET'),
    pirepCount: Array.isArray(pirep.data) ? pirep.data.length : 0,
    stale: isig.stale || air.stale || gair.stale,
    fetchedAt: Math.max(isig.fetchedAt || 0, air.fetchedAt || 0, gair.fetchedAt || 0) || null
  }
}
module.exports = { getAlerts, getDataset }
