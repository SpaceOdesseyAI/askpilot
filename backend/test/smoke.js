'use strict'
// Smoke test: boots server on 8799, checks /health + one briefing.
// Requires network (NOAA) + python3 eccodes/numpy.
const { spawn } = require('child_process')
const env = { ...process.env, PORT: '8799' }
const srv = spawn('node', ['server.js'], { cwd: __dirname + '/..', env })
const sleep = ms => new Promise(r => setTimeout(r, ms))
;(async () => {
  try {
    await sleep(800)
    const h = await (await fetch('http://localhost:8799/health')).json()
    console.log('health', h)
    const dep = new Date(Date.now() + 5 * 3600000).toISOString()
    const b = await (await fetch(
      `http://localhost:8799/briefing?origin=JFK&dest=LAX&departure=${dep}`)).json()
    console.log(b.route, 'overall', b.overall && b.overall.level,
      'segments', b.segments && b.segments.length, 'estimate', b.estimate)
    if (!h.ok || !b.segments || b.segments.length !== 8) process.exitCode = 1
  } catch (e) { console.error(e); process.exitCode = 1 }
  srv.kill()
})()
