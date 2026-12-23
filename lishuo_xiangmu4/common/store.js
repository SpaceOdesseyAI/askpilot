// Entitlements + trips + free-first-flight marker (local only, no account).
const K = { pro:'ap_pro', proExpiry:'ap_pro_expiry', proPlan:'ap_pro_plan',
  unlockedTrips:'ap_unlocked_trips', freeUsed:'ap_free_conclusion_used', trips:'ap_trips', singleCredits:'ap_single_credits',
  processedTxns:'ap_processed_single_txns' }
const PERIOD_DAYS = { weekly:7, yearly:365 }

export const isPro = () => {
  if (!uni.getStorageSync(K.pro)) return false
  const exp = Number(uni.getStorageSync(K.proExpiry) || 0)
  return exp > Date.now() // missing/invalid expiry = not entitled (fail closed)
}
export const setPro = (v, plan, fromTs) => {
  if (!v) { uni.setStorageSync(K.pro,''); uni.setStorageSync(K.proExpiry,''); uni.setStorageSync(K.proPlan,''); return }
  uni.setStorageSync(K.pro,1)
  if (plan) uni.setStorageSync(K.proPlan,plan)
  if (PERIOD_DAYS[plan]) {
    const cur = Number(uni.getStorageSync(K.proExpiry) || 0)
    const next = (fromTs || Date.now()) + PERIOD_DAYS[plan]*86400000
    uni.setStorageSync(K.proExpiry, Math.max(cur,next))
  }
}
export const getProState = () => ({ hasProMarker:!!uni.getStorageSync(K.pro),
  plan:uni.getStorageSync(K.proPlan)||'', expiry:Number(uni.getStorageSync(K.proExpiry)||0) })
export const clearExpiredPro = () => {
  const s = getProState()
  if (!s.hasProMarker || s.expiry > Date.now()) return false
  setPro(false); return true
}
// Single-flight purchase unlocks one trip key (ORIGIN-DEST-YYYY-MM-DD)
const asArray = (v) => Array.isArray(v) ? v : []
export const unlockTrip = (key) => {
  const list = asArray(uni.getStorageSync(K.unlockedTrips))
  if (!list.includes(key)) { list.push(key); uni.setStorageSync(K.unlockedTrips,list) }
}
export const addSingleCredit = () => uni.setStorageSync(K.singleCredits, (Number(uni.getStorageSync(K.singleCredits))||0)+1)
// Consumable idempotency: a single-briefing transaction grants at most once,
// whether delivered via purchase callback or redelivered unfinished via
// Restore (app kill / finish failure). Returns true only on first grant.
export const grantSingleOnce = (txnId, tripKey) => {
  const done = asArray(uni.getStorageSync(K.processedTxns))
  if (txnId && done.includes(txnId)) return false
  if (tripKey) unlockTrip(tripKey); else addSingleCredit()
  if (txnId) { done.push(txnId); uni.setStorageSync(K.processedTxns, done.slice(-200)) }
  return true
}
export const consumeSingleCredit = (key) => { const n = Number(uni.getStorageSync(K.singleCredits))||0
  if (n<=0) return false; uni.setStorageSync(K.singleCredits,n-1); unlockTrip(key); return true }
export const isTripUnlocked = (key) => isPro() || asArray(uni.getStorageSync(K.unlockedTrips)).includes(key)
// Free layer: first flight overall conclusion per device
export const freeConclusionUsed = () => !!uni.getStorageSync(K.freeUsed)
// Store WHICH trip consumed the free conclusion so My Trips can reopen that
// one (and only that one) without unlocking every saved conclusion.
export const freeConclusionKey = () => { const v = uni.getStorageSync(K.freeUsed)
  return typeof v === 'string' && v !== '1' ? v : '' }
export const markFreeConclusionUsed = (key) => uni.setStorageSync(K.freeUsed, key || 1)
// Saved trips (with cached briefing for offline)
export const listTrips = () => asArray(uni.getStorageSync(K.trips))
  .filter(t => t && t.key && t.briefing && t.briefing.overall)
export const saveTrip = (trip) => {
  const trips = listTrips().filter(t => t.key !== trip.key)
  trips.unshift(trip)
  // Cap saved briefings so storage quota cannot silently break saves.
  uni.setStorageSync(K.trips, trips.slice(0, 30))
}
export const removeTrip = (key) => uni.setStorageSync(K.trips, listTrips().filter(t => t.key !== key))
