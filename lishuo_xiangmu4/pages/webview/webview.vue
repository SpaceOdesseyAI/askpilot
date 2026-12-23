<template>
  <view>
    <web-view v-if="url" :src="url" @error="onError"></web-view>
    <view v-else class="card"><view class="muted">Page unavailable. Go back and try again.</view></view>
  </view>
</template>
<script>
// Terms / Privacy / Support viewer. Settings is a tabBar page, so links
// must land here (navigateTo to a tabBar page fails; an inline web-view
// on a tab page would cover the screen with no back button).
export default {
  data() { return { url:'' } },
  onLoad(q) { if (q.url) { try { this.url = decodeURIComponent(q.url) } catch (e) { this.url = '' } } },
  methods: {
    onError() { uni.showToast({ title:'Could not load page', icon:'none' }) }
  }
}
</script>
