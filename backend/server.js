'use strict'
// AskPilot backend — zero npm dependencies (Node >= 18 built-in fetch).
// Local run: node server.js   (PORT env, default 8787)
// NOT deployed yet: deployment target pending 猫哥 confirmation (see README).
const http = require('http')
const { buildBriefing, byIata } = require('./lib/briefing')

const PORT = process.env.PORT || 8787
const cache = new Map() // key -> {at, body}; stale fallback on upstream failure
const CACHE_TTL = 15 * 60 * 1000
const CACHE_MAX = 500 // bound memory; oldest evicted first
const STALE_MAX = 6 * 3600 * 1000 // never serve weather older than this, even labelled stale
const inflight = new Map() // key -> Promise; coalesce identical concurrent builds
let building = 0
const MAX_BUILDING = 6 // each build spawns Python workers + NOAA fetches
// Per-IP rate limit. Behind a reverse proxy remoteAddress is the proxy, so
// the proxy must also rate-limit (or pass real IP and set TRUST_PROXY=1).
const RATE_MAX = 60, RATE_WINDOW = 60 * 1000
const rate = new Map() // ip -> {at, n}
function rateOk(req) {
  const ip = (process.env.TRUST_PROXY
    ? String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
    : '') || req.socket.remoteAddress || '?'
  const now = Date.now()
  let r = rate.get(ip)
  if (!r || now - r.at >= RATE_WINDOW) { r = { at: now, n: 0 }; rate.set(ip, r) }
  if (rate.size > 10000) { // bound memory: expire old, evict oldest (never reset all)
    for (const [k, v] of rate) if (now - v.at >= RATE_WINDOW) rate.delete(k)
    while (rate.size > 10000) rate.delete(rate.keys().next().value)
  }
  return ++r.n <= RATE_MAX
}

function send(res, status, obj) {
  const body = JSON.stringify(obj)
  res.writeHead(status, { 'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS' })
  res.end(body)
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost')
    if (req.method === 'OPTIONS') return send(res, 204, {})
    if (req.method !== 'GET') return send(res, 405, { error: 'method not allowed' })
    if (!rateOk(req)) return send(res, 429, { error: 'too many requests' })
    if (url.pathname === '/health') return send(res, 200, { ok: true, service: 'askpilot-backend' })
    if (url.pathname === '/airports') {
      const q = (url.searchParams.get('q') || '').toLowerCase().slice(0, 64)
      const hits = Object.values(byIata)
        .filter(a => !q || a.iata.toLowerCase().startsWith(q) ||
          a.city.toLowerCase().includes(q) || a.name.toLowerCase().includes(q))
        .slice(0, 20)
      return send(res, 200, { airports: hits })
    }
    if (url.pathname === '/briefing') {
      const origin = url.searchParams.get('origin')
      const dest = url.searchParams.get('dest')
      const departure = url.searchParams.get('departure')
      if (!origin || !dest || !departure) {
        return send(res, 400, { error: 'origin, dest, departure (ISO8601) required' })
      }
      // Exact departure in key: body carries segment times derived from it,
      // so an hour-bucketed key would serve another request's times.
      const key = `${origin.toUpperCase()}-${dest.toUpperCase()}-${departure}`
      const hit = cache.get(key)
      if (hit && Date.now() - hit.at < CACHE_TTL) return send(res, 200, hit.body)
      let job = inflight.get(key)
      if (!job) {
        if (building >= MAX_BUILDING) return send(res, 503, { error: 'server busy, retry shortly' })
        building++
        job = buildBriefing({ origin, dest, departure })
          .then(body => {
            cache.set(key, { at: Date.now(), body })
            while (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value)
            return body
          })
          .finally(() => { building--; inflight.delete(key) })
        inflight.set(key, job)
      }
      try {
        return send(res, 200, await job)
      } catch (e) {
        if (hit && Date.now() - hit.at < STALE_MAX) {
          return send(res, 200, { ...hit.body, stale: true }) // degradation
        }
        throw e
      }
    }
    return send(res, 404, { error: 'not found' })
  } catch (e) {
    const status = e.status || 500
    if (status >= 500 && !e.status) console.error(e) // detail server-side only
    return send(res, status, { error: e.status ? e.message : 'internal error' })
  }
})
server.listen(PORT, () => console.log(`askpilot-backend listening on :${PORT}`))
