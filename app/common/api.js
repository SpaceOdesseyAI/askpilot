import { API_BASE } from './config.js'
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
        const ok = res.statusCode === 200 && d && Array.isArray(d.segments) && d.segments.length &&
          d.overall && d.overall.level && d.overall.conclusion && d.overall.bumpiestWindow &&
          d.origin && d.destination
        if (ok) { if (!Array.isArray(d.sources)) d.sources = []; resolve(d) }
        else reject(new Error((d && d.error) || 'Could not load your briefing. Please retry.'))
      },
      fail: () => reject(new Error('Network problem. Check your connection and retry.'))
    })
  })
}
export const tripKeyOf = (origin, dest, dateStr) => `${origin}-${dest}-${dateStr}`
