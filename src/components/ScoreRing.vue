<template>
  <div class="score-ring" :style="{ width: size + 'px', height: size + 'px' }">
    <svg :width="size" :height="size" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="42" fill="none" stroke="#f0e6d6" :stroke-width="strokeWidth" />
      <circle
        cx="50" cy="50" r="42" fill="none"
        :stroke="color"
        :stroke-width="strokeWidth"
        stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="offset"
        transform="rotate(-90 50 50)"
        style="transition: stroke-dashoffset 0.6s ease"
      />
    </svg>
    <span class="score-text" :style="{ fontSize: size * 0.28 + 'px' }">{{ score }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  score: { type: Number, default: 0 },
  size: { type: Number, default: 56 },
  strokeWidth: { type: Number, default: 6 },
})

const circumference = 2 * Math.PI * 42
const offset = computed(() => circumference * (1 - props.score / 100))
const color = computed(() => {
  if (props.score >= 85) return '#4CAF50'
  if (props.score >= 70) return '#D4A853'
  if (props.score >= 50) return '#FF9800'
  return '#FF5722'
})
</script>

<style scoped>
.score-ring {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.score-text {
  position: absolute;
  font-weight: 700;
  color: var(--color-primary);
  font-family: var(--font-title);
}
</style>
