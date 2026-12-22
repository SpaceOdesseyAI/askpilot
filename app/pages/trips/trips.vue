<template>
  <view>
    <view v-if="!trips.length" class="card">
      <view class="h1" style="font-size:20px">No saved trips yet</view>
      <view class="muted">Check a flight and it will be saved here for offline viewing.</view>
    </view>
    <view class="card pass" v-for="t in trips" :key="t.key" @tap="open(t)">
      <view class="passhead"><text class="code">{{ t.origin }}</text><text class="arrow">→</text>
        <text class="code">{{ t.dest }}</text>
        <text class="dot" :class="t.briefing.overall.level"></text></view>
      <view class="muted">{{ t.date }} · {{ t.time }} · {{ t.briefing.overall.level }} overall</view>
      <view class="row">
        <view class="mini" @tap.stop="remind(t)">{{ t.remind===false ? 'Remind me' : (remindersOn ? 'Reminders on' : 'Remind me') }}</view>
        <view class="mini danger" @tap.stop="remove(t)">Delete</view>
      </view>
    </view>
  </view>
</template>
<script>
import { listTrips, removeTrip, saveTrip, isTripUnlocked } from '../../common/store.js'
import { remindersEnabled, enableReminders, rescheduleAllReminders } from '../../common/reminders.js'
export default {
  data() { return { trips: [], remindersOn: false } },
  onShow() { this.trips = listTrips(); this.remindersOn = remindersEnabled() },
  methods: {
    open(t) { uni.navigateTo({ url:'/pages/conclusion/conclusion?key=' + encodeURIComponent(t.key),
      fail: () => uni.showToast({ title:'Could not open trip', icon:'none' }) }) },
    remove(t) { uni.showModal({ title:'Delete this trip?', content:'The saved briefing will be removed from this device.',
      success: (r) => { if (r.confirm) { removeTrip(t.key); this.trips = listTrips(); rescheduleAllReminders() } } }) },
    async remind(t) {
      if (!isTripUnlocked(t.key)) {
        uni.navigateTo({ url:'/pages/paywall/paywall?key=' + encodeURIComponent(t.key),
          fail: () => uni.showToast({ title:'Could not open unlock page', icon:'none' }) }); return
      }
      if (!this.remindersOn) {
        const r = await enableReminders()
        this.remindersOn = remindersEnabled()
        if (r.ok) uni.showToast({ title:'Reminders on', icon:'success' })
        return
      }
      // Toggle this trip, then clear + re-schedule everything (no per-message cancel API).
      t.remind = t.remind === false ? true : false
      saveTrip(t); this.trips = listTrips()
      const r = await rescheduleAllReminders()
      uni.showToast({ title: t.remind === false
          ? (r.clearFailed ? 'Off, but old reminders may still appear — check iOS notification settings' : 'Reminders off for this trip')
          : (r.failed ? (r.scheduled ? 'Some reminders could not be scheduled — check iOS notification settings'
              : 'Could not schedule — check iOS notification settings') : 'Reminders on'),
        icon:'none', duration:3000 })
    }
  }
}
</script>
<style>
.passhead{display:flex;align-items:center}.code{font-size:26px;font-weight:800;letter-spacing:1px}
.arrow{margin:0 12px;color:#F59E0B;font-weight:800}
.dot{width:12px;height:12px;border-radius:50%;margin-left:auto}
.dot.smooth{background:#22C55E}.dot.light{background:#EAB308}.dot.moderate{background:#F97316}
.row{display:flex;gap:10px;margin-top:12px}
.mini{background:#F6F7FA;border-radius:10px;padding:8px 14px;font-size:14px;font-weight:600}
.mini.danger{color:#B91C1C}
</style>
