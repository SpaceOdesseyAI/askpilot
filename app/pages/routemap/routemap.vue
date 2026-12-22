<template>
  <view v-if="trip && unlocked">
    <view class="card">
      <view class="h1" style="font-size:21px">{{ b.route }}</view>
      <view class="muted">Route map with turbulence segments. Guidance only — not live flight tracking.</view>
      <!-- Canvas is mounted only on this page; no inputs here, so the native
           layer cannot swallow taps elsewhere. -->
      <canvas canvas-id="routeCanvas" class="map"></canvas>
      <view class="legend">
        <text class="dot smooth"></text><text>Smooth</text>
        <text class="dot light"></text><text>Light</text>
        <text class="dot moderate"></text><text>Moderate</text>
      </view>
    </view>
  </view>
  <view v-else class="card"><view class="muted">Unlock the briefing to see the route map.</view>
    <view class="btn-primary" style="margin-top:14px" @tap="goPaywall">Unlock</view></view>
</template>
<script>
import { listTrips, isTripUnlocked } from '../../common/store.js'
import { ensureFullBriefing } from '../../common/api.js'
export default {
  data() { return { trip:null, key:'', unlocked:false } },
  computed: { b() { return this.trip.briefing } },
  onLoad(q) { this.key = q.key || ''; this.refresh() },
  onReady() { if (this.trip && this.unlocked) this.draw() },
  // Returning from the paywall after unlocking: refresh entitlement and
  // draw (canvas was not mounted while locked).
  onShow() { const was = this.unlocked; this.refresh()
    if (this.trip && this.unlocked && !was) this.$nextTick(() => this.draw()) },
  methods: {
    async refresh() { if (!this.key) return
      this.trip = listTrips().find(t => t.key === this.key) || this.trip
      this.unlocked = isTripUnlocked(this.key)
      if (this.trip && this.unlocked && !(this.trip.briefing.segments || []).length) {
        try { this.trip = await ensureFullBriefing(this.trip); this.$nextTick(() => this.draw())
        } catch (e) { uni.showToast({ title:'Could not load full briefing — check connection', icon:'none', duration:3000 }) }
      } },
    goPaywall() { uni.navigateTo({ url:'/pages/paywall/paywall?key=' + encodeURIComponent(this.key),
      fail: () => uni.showToast({ title:'Could not open page', icon:'none' }) }) },
    draw() {
      const ctx = uni.createCanvasContext('routeCanvas', this)
      const W = 320, H = 220, pad = 26
      const pts = this.b.segments.map(s => ({ lat:s.lat, lon:s.lon, level:s.level }))
      const all = [{ lat:this.b.origin.lat, lon:this.b.origin.lon }, ...pts,
                   { lat:this.b.destination.lat, lon:this.b.destination.lon }]
      // unwrap longitudes near origin to avoid dateline jumps
      const base = all[0].lon
      all.forEach(p => { while (p.lon - base > 180) p.lon -= 360; while (p.lon - base < -180) p.lon += 360 })
      const lats = all.map(p => p.lat), lons = all.map(p => p.lon)
      const minLa = Math.min(...lats), maxLa = Math.max(...lats)
      const minLo = Math.min(...lons), maxLo = Math.max(...lons)
      const X = lon => pad + (lon - minLo) / Math.max(1, maxLo - minLo) * (W - 2 * pad)
      const Y = lat => H - pad - (lat - minLa) / Math.max(1, maxLa - minLa) * (H - 2 * pad)
      ctx.setFillStyle('#EEF2F7'); ctx.fillRect(0, 0, W, H)
      const colors = { smooth:'#22C55E', light:'#EAB308', moderate:'#F97316' }
      for (let i = 0; i < all.length - 1; i++) {
        ctx.beginPath(); ctx.setStrokeStyle(colors[pts[Math.min(i, pts.length-1)].level] || '#94A3B8')
        ctx.setLineWidth(5); ctx.setLineCap('round')
        ctx.moveTo(X(all[i].lon), Y(all[i].lat)); ctx.lineTo(X(all[i+1].lon), Y(all[i+1].lat)); ctx.stroke()
      }
      ctx.setFillStyle('#0B1324'); ctx.setFontSize(13)
      ctx.fillText(this.b.origin.iata, X(all[0].lon) - 12, Y(all[0].lat) - 10)
      ctx.fillText(this.b.destination.iata, X(all[all.length-1].lon) - 12, Y(all[all.length-1].lat) - 10)
      ctx.draw()
    }
  }
}
</script>
<style>
.map{width:320px;height:220px;margin:14px auto;border-radius:14px}
.legend{display:flex;align-items:center;gap:6px;font-size:13px;color:#6B7280}
.dot{width:11px;height:11px;border-radius:50%;margin-left:12px}
.dot.smooth{background:#22C55E}.dot.light{background:#EAB308}.dot.moderate{background:#F97316}
</style>
