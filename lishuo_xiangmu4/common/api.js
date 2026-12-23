import { API_BASE } from './config.js'
import { saveTrip } from './store.js'
// Briefing fetch. API_BASE empty (backend not deployed yet) -> visible
// error, never fake data. Cached briefings remain viewable offline.
export function fetchBriefing(origin, dest, departureISO) {
  if (!API_BASE) return Promise.reject(new Error('Briefing service is being set up. Please try again soon.'))
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${API_BASE}/briefing?origin=${encodeURIComponent(origin)}&dest=${encodeURIComponent(dest)}&departure=${encodeURIComponent(departureISO)}`,
      timeout: 60000,
      success: (res) => {
        const d = res.data
        // Validate the shape every page renders, so a partial/malformed
        // response fails visibly here instead of crashing a page later.
        const num = v => typeof v === 'number' && isFinite(v)
        const ok = res.statusCode === 200 && d && Array.isArray(d.segments) && d.segments.length &&
          d.segments.every(s => s && num(s.lat) && num(s.lon) &&
            ['smooth','light','moderate','unknown'].includes(s.level)) &&
          d.overall && d.overall.level && d.overall.conclusion && d.overall.bumpiestWindow &&
          d.origin && d.destination && num(d.origin.lat) && num(d.origin.lon) &&
          num(d.destination.lat) && num(d.destination.lon)
        if (ok) { if (!Array.isArray(d.sources)) d.sources = []; resolve(d) }
        else reject(new Error((d && d.error) || 'Could not load your briefing. Please retry.'))
      },
      fail: () => reject(new Error('Network problem. Check your connection and retry.'))
    })
  })
}
// Locked trips are saved conclusion-only (no segment payload). After unlock,
// fetch the full briefing once and cache it for offline viewing.
export async function ensureFullBriefing(trip) {
  if (!trip || (trip.briefing.segments && trip.briefing.segments.length)) return trip
  const briefing = await fetchBriefing(trip.origin, trip.dest, trip.departure)
  const updated = { ...trip, briefing }
  saveTrip(updated)
  return updated
}
export const tripKeyOf = (origin, dest, dateStr) => `${origin}-${dest}-${dateStr}`
