'use strict'
const R = 6371
const rad = d => d * Math.PI / 180
function haversineKm(a, b) {
  const dLa = rad(b.lat - a.lat), dLo = rad(b.lon - a.lon)
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLo / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}
// Great-circle interpolation, f in [0,1]
function slerp(a, b, f) {
  const la1 = rad(a.lat), lo1 = rad(a.lon), la2 = rad(b.lat), lo2 = rad(b.lon)
  const d = 2 * Math.asin(Math.sqrt(Math.sin((la2 - la1) / 2) ** 2 +
    Math.cos(la1) * Math.cos(la2) * Math.sin((lo2 - lo1) / 2) ** 2))
  if (d === 0) return { lat: a.lat, lon: a.lon }
  const A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d)
  const x = A * Math.cos(la1) * Math.cos(lo1) + B * Math.cos(la2) * Math.cos(lo2)
  const y = A * Math.cos(la1) * Math.sin(lo1) + B * Math.cos(la2) * Math.sin(lo2)
  const z = A * Math.sin(la1) + B * Math.sin(la2)
  return { lat: Math.atan2(z, Math.sqrt(x * x + y * y)) * 180 / Math.PI,
           lon: Math.atan2(y, x) * 180 / Math.PI }
}
// Ray-casting point-in-polygon; coords: [{lat,lon}] or [[lon,lat]]
// Longitudes unwrapped sequentially so dateline-crossing polygons
// (Pacific FIRs) test correctly instead of spanning the whole map.
function pointInPolygon(pt, coords) {
  let inside = false
  const pts = coords.map(c => Array.isArray(c) ? { lon: c[0], lat: c[1] } : { lon: c.lon, lat: c.lat })
    .filter(p => Number.isFinite(p.lon) && Number.isFinite(p.lat))
  if (pts.length < 3) return false
  for (let i = 1; i < pts.length; i++) {
    while (pts[i].lon - pts[i - 1].lon > 180) pts[i].lon -= 360
    while (pts[i].lon - pts[i - 1].lon < -180) pts[i].lon += 360
  }
  let px = pt.lon
  while (px - pts[0].lon > 180) px -= 360
  while (px - pts[0].lon < -180) px += 360
  pt = { lat: pt.lat, lon: px }
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].lon, yi = pts[i].lat, xj = pts[j].lon, yj = pts[j].lat
    if (((yi > pt.lat) !== (yj > pt.lat)) &&
        (pt.lon < (xj - xi) * (pt.lat - yi) / (yj - yi) + xi)) inside = !inside
  }
  return inside
}
module.exports = { haversineKm, slerp, pointInPolygon }
