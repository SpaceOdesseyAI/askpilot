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
        <view class="mini danger" @tap.stop="remove(t)">Delete</view>
      </view>
    </view>
  </view>
</template>
<script>
import { listTrips, removeTrip, isTripUnlocked, freeConclusionUsed, freeConclusionKey } from '../../common/store.js'
export default {
  data() { return { trips: [] } },
  onShow() { this.trips = listTrips() },
  methods: {
    open(t) {
      // Saved conclusions are not a free-for-all: only the unlocked trips
      // and the one trip that consumed the free conclusion may open.
      if (!isTripUnlocked(t.key) && freeConclusionUsed() && freeConclusionKey() !== t.key) {
        uni.navigateTo({ url:'/pages/paywall/paywall?key=' + encodeURIComponent(t.key),
          fail: () => uni.showToast({ title:'Could not open unlock page', icon:'none' }) }); return
      }
      uni.navigateTo({ url:'/pages/conclusion/conclusion?key=' + encodeURIComponent(t.key),
      fail: () => uni.showToast({ title:'Could not open trip', icon:'none' }) }) },
    remove(t) { uni.showModal({ title:'Delete this trip?', content:'The saved briefing will be removed from this device.',
      success: (r) => { if (r.confirm) { removeTrip(t.key); this.trips = listTrips() } } }) }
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
