'use strict'
// AskPilot backend — zero npm dependencies (Node >= 18 built-in fetch).
// Local run: node server.js   (PORT env, default 8787)
// NOT deployed yet: deployment target pending 猫哥 confirmation (see README).
const http = require('http')
const { buildBriefing, byIata } = require('./lib/briefing')

const PORT = process.env.PORT || 8787
const cache = new Map() // key -> {at, body}; stale fallback on upstream failure
const CACHE_TTL = 15 * 60 * 1000

function send(res, status, obj) {
  const body = JSON.stringify(obj)
  res.writeHead(status, { 'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type' })
  res.end(body)
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost')
  try {
    if (url.pathname === '/health') return send(res, 200, { ok: true, service: 'askpilot-backend' })
    if (url.pathname === '/airports') {
      const q = (url.searchParams.get('q') || '').toLowerCase()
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
      const key = `${origin}-${dest}-${departure.slice(0, 13)}`
      const hit = cache.get(key)
      if (hit && Date.now() - hit.at < CACHE_TTL) return send(res, 200, hit.body)
      try {
        const body = await buildBriefing({ origin, dest, departure })
        cache.set(key, { at: Date.now(), body })
        return send(res, 200, body)
      } catch (e) {
        if (hit) return send(res, 200, { ...hit.body, stale: true }) // degradation
        throw e
      }
    }
    return send(res, 404, { error: 'not found' })
  } catch (e) {
    return send(res, e.status || 500, { error: e.message || 'internal error' })
  }
})
server.listen(PORT, () => console.log(`askpilot-backend listening on :${PORT}`))
