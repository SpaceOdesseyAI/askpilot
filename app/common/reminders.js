// Local departure reminders (no push server, no account).
// Uses uni.createPushMessage with `delay` (seconds) — the `when` option is
// not supported on iOS. There is no per-message cancel API, so any change
// (enable/disable/delete/edit) clears and re-schedules every future
// reminder from the saved-trip registry. Code-level only until the
// real-device checklist in docs/test-cases.md passes.
import { listTrips, isTripUnlocked } from './store.js'

const K = { enabled:'ap_reminders_enabled', registry:'ap_reminder_registry' }
const HOUR = 3600000

export const remindersEnabled = () => !!uni.getStorageSync(K.enabled)
const setEnabled = (v) => uni.setStorageSync(K.enabled, v ? 1 : '')

// Fire times for a trip: evening before (19:00 local) + 3h before departure.
// Only future times (>60s away) are returned.
export const reminderTimes = (trip, now = Date.now()) => {
  const dep = new Date(trip.departure || (trip.date + 'T' + trip.time + ':00')).getTime()
  if (isNaN(dep)) return []
  const evening = new Date(dep); evening.setDate(evening.getDate() - 1); evening.setHours(19, 0, 0, 0)
  return [
    { kind:'evening', at: evening.getTime(),
      title:'Tomorrow: ' + trip.origin + ' → ' + trip.dest,
      content:'Your turbulence outlook is saved. Open AskPilot tonight for the latest briefing before you fly.' },
    { kind:'preflight', at: dep - 3 * HOUR,
      title:'Today: ' + trip.origin + ' → ' + trip.dest,
      content:'Departure in about 3 hours. Check the latest segment briefing before you head to the airport.' }
  ].filter(r => r.at > now + 60000 && r.at < dep)
}

const pushAvailable = () => typeof uni.createPushMessage === 'function'

// Schedule one local notification; resolves true/false, never rejects.
const scheduleOne = (trip, r) => new Promise((resolve) => {
  if (!pushAvailable()) return resolve(false)
  try {
    uni.createPushMessage({
      title: r.title, content: r.content,
      payload: JSON.stringify({ type:'trip-reminder', key: trip.key, kind: r.kind }),
      delay: Math.max(1, Math.round((r.at - Date.now()) / 1000)),
      cover: false,
      success: () => resolve(true),
      fail: () => resolve(false)
    })
  } catch (e) { resolve(false) }
})

// Clear + re-schedule all future reminders for saved trips that opted in
// (trip.remind !== false once reminders are enabled globally).
// Returns { scheduled, failed } counts.
export const rescheduleAllReminders = async () => {
  const registry = []
  let scheduled = 0, failed = 0
  let clearFailed = false
  try { if (typeof plus !== 'undefined' && plus.push && plus.push.clear) plus.push.clear() } catch (e) { clearFailed = true }
  if (remindersEnabled()) {
    for (const trip of listTrips()) {
      if (trip.remind === false) continue
      if (!isTripUnlocked(trip.key)) continue // reminders are a paid-layer feature (SYNC.md)
      for (const r of reminderTimes(trip)) {
        const ok = await scheduleOne(trip, r)
        if (ok) { scheduled++; registry.push({ key: trip.key, kind: r.kind, at: r.at }) }
        else failed++
      }
    }
  }
  uni.setStorageSync(K.registry, registry)
  return { scheduled, failed, clearFailed }
}

// Permission flow: explain first, then let the first scheduled message
// trigger the system prompt. Visible failure if scheduling is refused.
export const enableReminders = () => new Promise((resolve) => {
  uni.showModal({
    title: 'Departure reminders',
    content: 'AskPilot can remind you locally the evening before and 3 hours before departure to check the latest briefing. No account, no marketing notifications. iOS will ask for notification permission.',
    confirmText: 'Enable', cancelText: 'Not now',
    success: async (r) => {
      if (!r.confirm) return resolve({ ok:false, cancelled:true })
      setEnabled(true)
      const res = await rescheduleAllReminders()
      if (res.failed) {
        if (res.scheduled) {
          uni.showModal({ title:'Some reminders could not be scheduled', showCancel:false,
            content:'Only part of your reminders were set. Please allow notifications for AskPilot in iOS Settings > Notifications, then toggle reminders off and on.' })
          return resolve({ ok:true, partial:true, ...res })
        }
        setEnabled(false)
        uni.showModal({ title:'Reminders unavailable', showCancel:false,
          content:'Notifications could not be scheduled. Please allow notifications for AskPilot in iOS Settings > Notifications, then try again.' })
        return resolve({ ok:false, ...res })
      }
      resolve({ ok:true, ...res })
    },
    fail: () => resolve({ ok:false })
  })
})

export const disableReminders = async () => { setEnabled(false); return rescheduleAllReminders() }

// Notification tap → open that trip's conclusion page.
export const initReminderTapHandler = () => {
  try {
    if (typeof plus === 'undefined' || !plus.push || !plus.push.addEventListener) return
    plus.push.addEventListener('click', (msg) => {
      try {
        const p = typeof msg.payload === 'string' ? JSON.parse(msg.payload) : msg.payload
        if (p && p.type === 'trip-reminder' && p.key) {
          uni.navigateTo({ url:'/pages/conclusion/conclusion?key=' + encodeURIComponent(p.key),
            fail: () => uni.switchTab({ url:'/pages/trips/trips' }) })
        }
      } catch (e) {}
    }, false)
  } catch (e) {}
}
