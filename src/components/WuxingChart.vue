<template>
  <div class="wuxing-chart">
    <div v-for="wx in wuxingList" :key="wx.name" class="wx-bar-row">
      <span class="wx-label" :class="'wx-' + wx.name">{{ wx.name }}</span>
      <div class="wx-bar-bg">
        <div class="wx-bar-fill" :class="'bg-' + wx.name" :style="{ width: wx.percent + '%' }"></div>
      </div>
      <span class="wx-count">{{ wx.count }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  wuxing: { type: Object, default: () => ({}) }
})

const wuxingList = computed(() => {
  const names = ['金', '木', '水', '火', '土']
  const max = Math.max(...names.map(n => props.wuxing[n] || 0), 1)
  return names.map(name => ({
    name,
    count: props.wuxing[name] || 0,
    percent: ((props.wuxing[name] || 0) / max) * 100
  }))
})
</script>

<style scoped>
.wuxing-chart {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 8px 0;
}

.wx-bar-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.wx-label {
  width: 28px;
  text-align: center;
  font-weight: 500;
  font-size: 14px;
}

.wx-金 { color: var(--color-metal); }
.wx-木 { color: var(--color-wood); }
.wx-水 { color: var(--color-water); }
.wx-火 { color: var(--color-fire); }
.wx-土 { color: var(--color-earth); }

.wx-bar-bg {
  flex: 1;
  height: 16px;
  background: #f5f0e8;
  border-radius: 8px;
  overflow: hidden;
}

.wx-bar-fill {
  height: 100%;
  border-radius: 8px;
  transition: width 0.5s ease;
}

.bg-金 { background: var(--color-metal); }
.bg-木 { background: var(--color-wood); }
.bg-水 { background: var(--color-water); }
.bg-火 { background: var(--color-fire); }
.bg-土 { background: var(--color-earth); }

.wx-count {
  width: 20px;
  text-align: center;
  font-size: 13px;
  color: var(--color-text-secondary);
}
</style>
