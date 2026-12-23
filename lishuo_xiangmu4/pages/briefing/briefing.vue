<template>
  <view v-if="trip && unlocked">
    <view class="card">
      <view class="h1" style="font-size:21px">{{ b.overall.conclusion }}</view>
      <view class="band"><view v-for="s in b.segments" :key="s.index" class="seg" :class="s.level"></view></view>
      <view class="muted">Updated {{ updatedText }} · {{ b.estimateNote }}</view>
    </view>
    <view class="card" v-for="s in b.segments" :key="'d'+s.index">
      <view class="seghead"><text class="dot" :class="s.level"></text>
        <text class="segtitle">{{ phaseLabel(s) }} · {{ timeLabel(s) }}</text>
        <text class="seglevel">{{ s.level }}</text></view>
      <view v-if="s.advisory && s.advisory.length" class="advisory">Official advisory covers this stretch.</view>
      <view class="para"><text class="k">Why: </text>{{ s.why }}</view>
      <view class="para"><text class="k">Pilots: </text>{{ s.pilotHandling }}</view>
      <view class="para"><text class="k">You: </text>{{ s.passengerTips }}</view>
    </view>
    <view class="card">
      <view class="btn-ghost" @tap="go('/pages/routemap/routemap')">Route Map</view>
      <view class="muted" style="margin-top:10px">Saved on this device — available offline. Sources: {{ sourceNames }}</view>
    </view>
  </view>
  <view v-else class="card">
    <view class="h1" style="font-size:20px">This briefing is locked</view>
    <view class="btn-primary" style="margin-top:14px" @tap="go('/pages/paywall/paywall')">Unlock</view>
  </view>
</template>
<script>
import { listTrips, isTripUnlocked } from '../../common/store.js'
import { ensureFullBriefing } from '../../common/api.js'
export default {
  data() { return { trip:null, key:'', unlocked:false } },
  computed: {
    b() { return this.trip.briefing },
    updatedText() { return new Date(this.b.updatedAt).toLocaleString() },
    sourceNames() { return this.b.sources.map(s => s.name).join(' · ') }
  },
  onLoad(q) { this.key = q.key || ''; this.refresh() },
  onShow() { this.refresh() },
  methods: {
    async refresh() { if (!this.key) return
      this.trip = listTrips().find(t => t.key === this.key) || this.trip
      this.unlocked = isTripUnlocked(this.key)
      if (this.trip && this.unlocked && !(this.trip.briefing.segments || []).length) {
        try { this.trip = await ensureFullBriefing(this.trip)
        } catch (e) { uni.showToast({ title:'Could not load full briefing — check connection', icon:'none', duration:3000 }) }
      } },
    go(p) { uni.navigateTo({ url: p + '?key=' + encodeURIComponent(this.key),
      fail: () => uni.showToast({ title:'Could not open page', icon:'none' }) }) },
    phaseLabel(s) { return s.phase === 'climb' ? 'Climb' : s.phase === 'descent' ? 'Descent' : 'Cruise ' + s.index },
    timeLabel(s) { return Math.round(s.fromMinute/6)/10 + '–' + Math.round(s.toMinute/6)/10 + 'h' }
  }
}
</script>
<style>
.band{display:flex;height:14px;border-radius:7px;overflow:hidden;margin:14px 0}
.seg{flex:1}.seg.smooth{background:#22C55E}.seg.light{background:#EAB308}.seg.moderate{background:#F97316}.seg.unknown{background:#CBD5E1}
.seghead{display:flex;align-items:center}
.dot{width:11px;height:11px;border-radius:50%;margin-right:8px}
.dot.smooth{background:#22C55E}.dot.light{background:#EAB308}.dot.moderate{background:#F97316}.dot.unknown{background:#94A3B8}
.segtitle{font-weight:800;flex:1}.seglevel{text-transform:capitalize;color:#6B7280;font-size:13px}
.para{margin-top:9px;font-size:15px;line-height:1.55}.k{font-weight:800}
.advisory{margin-top:8px;background:#FFF7ED;color:#9A3412;border-radius:10px;padding:8px 10px;font-size:13px;font-weight:600}
</style>
