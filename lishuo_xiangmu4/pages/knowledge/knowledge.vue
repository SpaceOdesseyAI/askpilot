<template>
  <view>
    <view class="card"><view class="h1" style="font-size:22px">Calm Flying Guide</view>
      <view class="muted">Short, honest answers for nervous flyers. Free, always.</view></view>
    <view class="card" v-for="c in cards" :key="c.id" @tap="toggle(c.id)">
      <view class="title">{{ c.title }}</view>
      <view v-if="openId === c.id" class="body">{{ c.body }}</view>
      <view v-else class="muted">Tap to read</view>
    </view>
  </view>
</template>
<script>
import { CARDS } from '../../common/knowledge.js'
export default { data() { return { cards: CARDS, openId: '' } },
  methods: { toggle(id) { this.openId = this.openId === id ? '' : id } } }
</script>
<style>.title{font-size:17px;font-weight:800}.body{margin-top:10px;font-size:15px;line-height:1.6}</style>
