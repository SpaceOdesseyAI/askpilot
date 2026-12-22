<template>
  <view v-if="trip && allowed">
    <view class="card">
      <view class="route">{{ b.route }}</view>
      <view class="level" :class="b.overall.level">{{ levelLabel }}</view>
      <view class="h1">{{ b.overall.conclusion }}</view>
      <view class="muted">Bumpiest window: {{ windowText }}</view>
      <view class="muted">Updated {{ updatedText }} · {{ b.estimateNote }}</view>
    </view>
    <view class="card" v-if="unlocked">
      <view class="btn-primary" @tap="go('/pages/briefing/briefing')">See Pilot Briefing</view>
      <view class="btn-ghost" style="margin-top:10px" @tap="go('/pages/routemap/routemap')">Route Map</view>
    </view>
    <view class="card" v-else>
      <view class="h1" style="font-size:20px">Want the full pilot briefing?</view>
      <view class="muted">Segment-by-segment timeline, why it may bump, what pilots do, route map and offline access.</view>
      <view class="btn-primary" style="margin-top:14px" @tap="go('/pages/paywall/paywall')">Unlock Briefing</view>
    </view>
    <view class="card"><view class="btn-ghost" @tap="share">Share Outlook</view></view>
  </view>
  <view v-else-if="trip" class="card">
    <view class="h1" style="font-size:20px">This outlook is locked</view>
    <view class="muted">Your free first conclusion was already used. Unlock this flight to see its outlook and full briefing.</view>
    <view class="btn-primary" style="margin-top:14px" @tap="go('/pages/paywall/paywall')">Unlock</view>
  </view>
  <view v-else class="card"><view class="muted">Trip not found. Go back and check a flight first.</view></view>
</template>
<script>
import { listTrips, isTripUnlocked, freeConclusionUsed, freeConclusionKey } from '../../common/store.js'
export default {
  data() { return { trip:null, key:'', unlocked:false, allowed:false } },
  computed: {
    b() { return this.trip.briefing },
    levelLabel() { return { smooth:'Mostly Smooth', light:'Light Bumpiness Possible', moderate:'A Bumpier Stretch Expected' }[this.b.overall.level] },
    windowText() { const w = this.b.overall.bumpiestWindow
      return Math.round(w.fromMinute/6)/10 + '–' + Math.round(w.toMinute/6)/10 + ' hours into the flight' },
    updatedText() { return new Date(this.b.updatedAt).toLocaleString() }
  },
  onLoad(q) { this.key = q.key || ''; this.refresh() },
  // Entitlement lives in storage (not reactive): refresh on every show so
  // returning from the paywall reflects a just-completed purchase.
  onShow() { this.refresh() },
  methods: {
    refresh() { if (!this.key) return
      this.trip = listTrips().find(t => t.key === this.key) || this.trip
this.unlocked = isTripUnlocked(this.key)
      this.allowed = this.unlocked || !freeConclusionUsed() || freeConclusionKey() === this.key },
    go(p) { uni.navigateTo({ url: p + '?key=' + encodeURIComponent(this.key),
      fail: () => uni.showToast({ title:'Could not open page', icon:'none' }) }) },
    share() { uni.shareWithSystem({ type:'text',
      summary: this.b.route + ': ' + this.b.overall.conclusion + ' — via AskPilot',
      fail: () => uni.showToast({ title:'Sharing unavailable', icon:'none' }) }) }
  }
}
</script>
<style>
.route{font-size:15px;font-weight:800;letter-spacing:1px}
.level{display:inline-block;margin:10px 0;padding:5px 12px;border-radius:999px;font-weight:700;font-size:13px}
.level.smooth{background:#DCFCE7;color:#166534}.level.light{background:#FEF9C3;color:#854D0E}
.level.moderate{background:#FFEDD5;color:#9A3412}
.muted{margin-top:10px}
</style>
