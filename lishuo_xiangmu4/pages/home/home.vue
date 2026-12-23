<template>
  <view>
    <view class="card hero">
      <image class="logo" src="/static/icon-1024.png" mode="aspectFit" />
      <view class="h1">Will your flight be bumpy?</view>
      <view class="muted">A calm, pilot-style briefing for your exact route — before you fly.</view>
      <view class="badge">Global Forecast</view>
    </view>
    <view class="card">
      <view class="label">From</view>
      <input class="input" v-model="fromQ" placeholder="City or airport code" @input="from = null; fromList = search(fromQ)" />
      <view v-for="a in fromList" :key="'f'+a.iata" class="airport" @tap="pick('from', a)">
        <text class="code">{{ a.iata }}</text><text>{{ a.city }} · {{ a.name }}</text></view>
      <view class="label">To</view>
      <input class="input" v-model="toQ" placeholder="City or airport code" @input="to = null; toList = search(toQ)" />
      <view v-for="a in toList" :key="'t'+a.iata" class="airport" @tap="pick('to', a)">
        <text class="code">{{ a.iata }}</text><text>{{ a.city }} · {{ a.name }}</text></view>
      <view class="label">Departure date</view>
      <picker mode="date" :value="date" :end="maxDate" @change="date = $event.detail.value">
        <view class="input">{{ date }}</view></picker>
      <view class="label">Departure time</view>
      <picker mode="time" :value="time" @change="time = $event.detail.value">
        <view class="input">{{ time }}</view></picker>
      <view v-if="error" class="error">{{ error }}</view>
      <view class="btn-primary" @tap="check">{{ loading ? 'Checking…' : 'Check Turbulence' }}</view>
      <view class="muted center">First flight outlook is free. Forecast guidance, not a guarantee.</view>
    </view>
  </view>
</template>
<script>
import { searchAirports } from '../../common/airports.js'
import { fetchBriefing, tripKeyOf } from '../../common/api.js'
import { saveTrip, markFreeConclusionUsed, freeConclusionUsed, isTripUnlocked, consumeSingleCredit } from '../../common/store.js'
export default {
  data() { const d = new Date(Date.now() + 86400000)
    const pad = n => String(n).padStart(2,'0')
    // Local calendar date (toISOString is UTC and can be off by a day)
    const fmt = x => x.getFullYear() + '-' + pad(x.getMonth()+1) + '-' + pad(x.getDate())
    // Backend forecast window is +120h; cap the picker at +5 days.
    const maxDate = fmt(new Date(Date.now() + 5 * 86400000))
    return { fromQ:'', toQ:'', from:null, to:null, fromList:[], toList:[],
      date: fmt(d), maxDate, time:'09:00', loading:false, error:'' } },
  methods: {
    search(q) { return searchAirports(q) },
    pick(which, a) {
      if (which === 'from') { this.from = a; this.fromQ = a.iata + ' · ' + a.city; this.fromList = [] }
      else { this.to = a; this.toQ = a.iata + ' · ' + a.city; this.toList = [] }
    },
    async check() {
      if (this.loading) return
      this.error = ''
      if (!this.from || !this.to) { this.error = 'Please choose both airports from the list.'; return }
      if (this.from.iata === this.to.iata) { this.error = 'Departure and arrival airports must differ.'; return }
      const dep = new Date(this.date + 'T' + this.time + ':00')
      if (isNaN(dep.getTime())) { this.error = 'Please pick a valid departure date and time.'; return }
      if (dep < new Date(Date.now() - 3600000)) { this.error = 'Departure time is in the past.'; return }
      if (dep > new Date(Date.now() + 120 * 3600000)) { this.error = 'Forecasts open 5 days before departure. Please check back closer to your flight.'; return }
      this.loading = true
      try {
        const briefing = await fetchBriefing(this.from.iata, this.to.iata, dep.toISOString())
        const key = tripKeyOf(this.from.iata, this.to.iata, this.date)
        if (!isTripUnlocked(key)) consumeSingleCredit(key)
        // Locked trips keep only the free conclusion locally; the paid
        // segment payload is fetched after unlock (ensureFullBriefing).
        const toSave = isTripUnlocked(key) ? briefing : { ...briefing, segments: [] }
        try {
          saveTrip({ key, origin:this.from.iata, dest:this.to.iata, date:this.date, time:this.time,
            departure:dep.toISOString(), briefing: toSave, savedAt:Date.now() })
        } catch (e) { this.error = 'Your outlook loaded but could not be saved on this device. Free up space and retry.'; return }
        if (freeConclusionUsed() && !isTripUnlocked(key)) {
          uni.navigateTo({ url:'/pages/paywall/paywall?key=' + encodeURIComponent(key),
            fail: () => { this.error = 'Could not open the unlock page. Please retry.' } }); return
        }
        // Only spend the free first conclusion when this flight is not
        // already unlocked by Pro or a Single Flight credit.
        if (!isTripUnlocked(key)) markFreeConclusionUsed(key)
        uni.navigateTo({ url:'/pages/conclusion/conclusion?key=' + encodeURIComponent(key),
          fail: () => { this.error = 'Could not open your outlook. Find it under My Trips.' } })
      } catch (e) { this.error = e.message || 'Something went wrong. Please retry.' }
      finally { this.loading = false }
    }
  }
}
</script>
<style>
.hero{text-align:left}.logo{width:56px;height:56px;border-radius:14px}
.badge{display:inline-block;margin-top:10px;background:#E6FFFA;color:#0F766E;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px}
.label{font-size:13px;font-weight:700;color:#6B7280;margin:14px 0 6px}
.input{background:#F6F7FA;border-radius:12px;padding:13px 14px;font-size:16px}
.airport{padding:11px 4px;border-bottom:1px solid #F1F2F4;font-size:14px}
.code{font-weight:800;margin-right:8px}
.btn-primary{margin-top:20px}.error{color:#B91C1C;margin-top:12px;font-size:14px}
.center{text-align:center;margin-top:10px}
</style>
