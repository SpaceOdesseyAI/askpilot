<template>
  <view class="wrap">
    <view class="close" @tap="back">✕</view>
    <image class="logo" src="/static/icon-1024.png" mode="aspectFit" />
    <view class="h1">Fly calmer, with a pilot-style briefing</view>
    <view class="muted">Segment timeline · why it bumps · what pilots do · route map · offline</view>
    <view class="plan" :class="{sel:selected==='yearly'}" @tap="selected='yearly'">
      <view class="tag">BEST VALUE</view>
      <view class="planrow"><text class="planname">Yearly</text><text class="price">{{ prices.yearly }}/year</text></view>
      <view class="muted">Unlimited briefings all year. Auto-renews yearly until cancelled.</view>
    </view>
    <view class="plan" :class="{sel:selected==='weekly'}" @tap="selected='weekly'">
      <view class="planrow"><text class="planname">Weekly</text><text class="price">{{ prices.weekly }}/week</text></view>
      <view class="muted">Unlimited briefings for 7 days — covers round trips. Auto-renews weekly until cancelled.</view>
    </view>
    <view class="plan" :class="{sel:selected==='single'}" @tap="selected='single'">
      <view class="planrow"><text class="planname">Single Flight</text><text class="price">{{ prices.single }} once</text></view>
      <view class="muted">Full briefing for one flight — buy now, use it on any trip, anytime. One-time payment, no subscription, never renews.</view>
    </view>
    <view v-if="error" class="error">{{ error }}</view>
    <view class="btn-primary" :class="{disabled:!ready||busy}" @tap="buy">
      {{ busy ? 'Processing…' : ready ? 'Continue' : 'Loading prices…' }}</view>
    <view class="links">
      <text @tap="restore">Restore Purchases</text><text> · </text>
      <text @tap="openUrl(terms)">Terms</text><text> · </text>
      <text @tap="openUrl(privacy)">Privacy</text>
    </view>
    <view class="muted small">Subscriptions auto-renew until cancelled. Manage or cancel anytime in your App Store account settings; cancel before the renewal date to avoid the next charge. Single Flight is a one-time purchase for one flight briefing, usable anytime, and does not renew.</view>
  </view>
</template>
<script>
import { loadProducts, purchase, restoreDetailed } from '../../common/iap.js'
import { TERMS_URL, PRIVACY_URL } from '../../common/config.js'
export default {
  data() { return { selected:'yearly', prices:{single:'—',weekly:'—',yearly:'—'},
    ready:false, busy:false, error:'', key:'', terms:TERMS_URL, privacy:PRIVACY_URL } },
  async onLoad(q) {
    this.key = q.key || ''
    try {
      const r = await loadProducts()
      this.prices = r.prices; this.ready = r.ready
      if (!r.ready) this.error = 'Prices could not be loaded from the App Store. Check your connection and reopen this page.'
    } catch (e) {
      this.ready = false
      this.error = 'Prices could not be loaded from the App Store. Check your connection and reopen this page.'
    }
  },
  methods: {
    back() { uni.navigateBack({ fail: () => uni.switchTab({ url:'/pages/home/home' }) }) },
    // Settings is a tabBar page (navigateTo to it fails); use the webview page.
    openUrl(u) { uni.navigateTo({ url:'/pages/webview/webview?url=' + encodeURIComponent(u),
      fail: () => { this.error = 'Could not open the page. Please retry.' } }) },
    async buy() {
      if (!this.ready || this.busy) return
      this.busy = true; this.error = ''
      try {
        await purchase(this.selected, this.key)
        uni.showToast({ title:(this.selected==='single'&&!this.key)?'Saved for your next flight':'Unlocked', icon:'success' })
        setTimeout(() => this.back(), 600)
      } catch (e) {
        this.error = (e && e.errMsg && /cancel/i.test(e.errMsg)) ? 'Purchase cancelled.'
          : 'Purchase could not be confirmed. If Apple charged you, tap Restore Purchases to recover it, or check your App Store purchase history.'
      } finally { this.busy = false }
    },
    async restore() {
      this.busy = true; this.error = ''
      try {
        const r = await restoreDetailed()
        if (r.singleCredits && !r.plan) {
          uni.showToast({ title:'Single Flight credit recovered — saved on this device for your next flight', icon:'none', duration:3000 })
        } else if (r.owned) { uni.showToast({ title:'Restored', icon:'success' }); setTimeout(() => this.back(), 600) }
        else this.error = 'No subscription found for this Apple ID. Restore recovers subscriptions only; Single Flight credits are stored on this device.'
      } catch (e) { this.error = 'Restore is unavailable right now. Please retry.' }
      finally { this.busy = false }
    }
  }
}
</script>
<style>
.wrap{padding:54px 16px 30px}.close{font-size:20px;color:#6B7280}
.logo{width:64px;height:64px;border-radius:16px;margin:14px 0}
.plan{background:#fff;border:2px solid #E5E7EB;border-radius:18px;padding:16px;margin-top:12px}
.plan.sel{border-color:#0B1324}
.tag{display:inline-block;background:#F59E0B;color:#fff;font-size:11px;font-weight:800;padding:3px 9px;border-radius:999px;margin-bottom:8px}
.planrow{display:flex;justify-content:space-between}.planname{font-size:17px;font-weight:800}
.price{font-size:17px;font-weight:800}
.btn-primary{margin-top:20px}.btn-primary.disabled{opacity:.45}
.links{text-align:center;margin-top:16px;font-size:14px;font-weight:600}
.small{margin-top:14px;font-size:12px}.error{color:#B91C1C;margin-top:12px;font-size:14px}
</style>
