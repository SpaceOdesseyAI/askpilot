import { API_BASE } from './config.js'
// Briefing fetch. API_BASE empty (backend not deployed yet) -> visible
// error, never fake data. Cached briefings remain viewable offline.
export function fetchBriefing(origin, dest, departureISO) {
  if (!API_BASE) return Promise.reject(new Error('Briefing service is being set up. Please try again soon.'))
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${API_BASE}/briefing?origin=${origin}&dest=${dest}&departure=${encodeURIComponent(departureISO)}`,
      timeout: 60000,
      success: (res) => {
        if (res.statusCode === 200 && res.data && res.data.segments) resolve(res.data)
        else reject(new Error((res.data && res.data.error) || 'Could not load your briefing. Please retry.'))
      },
      fail: () => reject(new Error('Network problem. Check your connection and retry.'))
    })
  })
}
export const tripKeyOf = (origin, dest, dateStr) => `${origin}-${dest}-${dateStr}`
