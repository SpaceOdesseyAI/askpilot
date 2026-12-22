<template>
  <view>
    <view class="card">
      <view class="row" @tap="toggleReminders"><text>Departure Reminders</text><text>{{ remindersOn ? 'On' : 'Off' }} ›</text></view>
      <view class="row" @tap="restore"><text>Restore Purchases</text><text>›</text></view>
      <view class="row" @tap="openUrl(terms)"><text>Terms of Use</text><text>›</text></view>
      <view class="row" @tap="openUrl(privacy)"><text>Privacy Policy</text><text>›</text></view>
      <view class="row" @tap="openUrl(support)"><text>Support</text><text>›</text></view>
    </view>
    <view class="card">
      <view class="title">Data & honesty</view>
      <view class="muted">US flights use NOAA official turbulence guidance; other routes use a model estimate from global weather data, always labelled. Official aviation advisories are overlaid. A forecast is guidance, not a guarantee, and never a promise about flight safety.</view>
      <view class="muted" style="margin-top:8px">Version 1.0.0</view>
    </view>
  </view>
</template>
<script>
import { restoreDetailed } from '../../common/iap.js'
import { remindersEnabled, enableReminders, disableReminders } from '../../common/reminders.js'
import { TERMS_URL, PRIVACY_URL, SUPPORT_URL } from '../../common/config.js'
export default {
  data() { return { terms:TERMS_URL, privacy:PRIVACY_URL, support:SUPPORT_URL, remindersOn:false } },
  onShow() { this.remindersOn = remindersEnabled() },
  methods: {
    openUrl(u) { uni.navigateTo({ url:'/pages/webview/webview?url=' + encodeURIComponent(u),
      fail: () => uni.showToast({ title:'Could not open page', icon:'none' }) }) },
    async toggleReminders() {
      if (this.remindersOn) { const r = await disableReminders(); this.remindersOn = false
        uni.showToast({ title: r.clearFailed ? 'Off, but old reminders may still appear' : 'Reminders off',
          icon:'none', duration:3000 }); return }
      const r = await enableReminders(); this.remindersOn = remindersEnabled()
      if (r.ok) uni.showToast({ title: r.partial ? 'Some reminders could not be scheduled'
        : (r.scheduled ? 'Reminders on' : 'On — schedules when you unlock an upcoming trip'),
        icon:'none', duration:3000 })
    },
    async restore() {
      try { const r = await restoreDetailed()
        uni.showToast({ title: r.owned ? 'Restored' : 'Nothing to restore', icon:'none' }) }
      catch (e) { uni.showToast({ title:'Restore unavailable', icon:'none' }) }
    }
  }
}
</script>
<style>
.row{display:flex;justify-content:space-between;padding:15px 2px;border-bottom:1px solid #F1F2F4;font-size:16px}
.title{font-size:17px;font-weight:800;margin-bottom:8px}
</style>
