<template>
  <Teleport to="body">
    <Transition name="oracle-fade">
      <div v-if="show" class="oracle-overlay">
        <div class="oracle-container">
          <!-- 八卦旋转 -->
          <div class="bagua-spinner">
            <div class="bagua-outer" :class="{ spinning: phase >= 0 }">☰ ☱ ☲ ☳ ☴ ☵ ☶ ☷</div>
            <div class="bagua-inner" :class="{ spinning: phase >= 1 }">
              <span class="taiji">☯</span>
            </div>
          </div>

          <!-- 天干地支滚动 -->
          <div class="ganzhi-scroll" v-if="phase >= 1">
            <span
              v-for="(char, i) in rollingChars"
              :key="i"
              class="ganzhi-char"
              :style="{ animationDelay: i * 0.1 + 's', opacity: phase >= 2 ? 1 : 0.5 }"
            >{{ char }}</span>
          </div>

          <!-- 五行粒子 -->
          <div class="wuxing-particles" v-if="phase >= 2">
            <span v-for="(wx, i) in wuxingList" :key="wx" class="wx-particle" :class="'wx-' + wx" :style="{ animationDelay: i * 0.3 + 's' }">
              {{ wx }}
            </span>
          </div>

          <!-- 进度文案 -->
          <p class="oracle-text">{{ currentText }}</p>

          <!-- 进度条 -->
          <div class="oracle-progress">
            <div class="oracle-progress-bar" :style="{ width: progress + '%' }"></div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'

const props = defineProps({
  show: { type: Boolean, default: false },
})

const emit = defineEmits(['complete'])

const phase = ref(-1)
const progress = ref(0)
const currentText = ref('')
const rollingChars = ref([])
const wuxingList = ['金', '木', '水', '火', '土']

const texts = [
  '正在排列天干地支...',
  '推算四柱八字...',
  '分析五行生克...',
  '计算三才五格...',
  '查阅生肖宜忌...',
  '匹配诗词典故...',
  '综合评分推演中...',
  '甄选吉名...',
]

const ganZhi = '甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥'

let timer = null
let charTimer = null

function startAnimation() {
  phase.value = 0
  progress.value = 0
  currentText.value = texts[0]
  rollingChars.value = []

  let textIdx = 0
  let prog = 0

  // 天干地支滚动字符
  charTimer = setInterval(() => {
    const idx = Math.floor(Math.random() * ganZhi.length)
    rollingChars.value.push(ganZhi[idx])
    if (rollingChars.value.length > 8) {
      rollingChars.value.shift()
    }
  }, 150)

  timer = setInterval(() => {
    prog += Math.random() * 8 + 4
    if (prog > 100) prog = 100
    progress.value = Math.round(prog)

    // 阶段切换
    if (prog > 20 && phase.value < 1) phase.value = 1
    if (prog > 50 && phase.value < 2) phase.value = 2
    if (prog > 80 && phase.value < 3) phase.value = 3

    // 文案切换
    const newIdx = Math.min(Math.floor(prog / (100 / texts.length)), texts.length - 1)
    if (newIdx !== textIdx) {
      textIdx = newIdx
      currentText.value = texts[textIdx]
    }

    if (prog >= 100) {
      clearInterval(timer)
      clearInterval(charTimer)
      setTimeout(() => emit('complete'), 400)
    }
  }, 300)
}

function stopAnimation() {
  clearInterval(timer)
  clearInterval(charTimer)
  phase.value = -1
  progress.value = 0
  rollingChars.value = []
}

watch(() => props.show, (val) => {
  if (val) startAnimation()
  else stopAnimation()
})

onUnmounted(() => {
  clearInterval(timer)
  clearInterval(charTimer)
})
</script>

<style scoped>
.oracle-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: radial-gradient(ellipse at center, #1a0a2e 0%, #0d0518 60%, #000 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.oracle-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 32px;
}

/* 八卦旋转 */
.bagua-spinner {
  position: relative;
  width: 160px;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bagua-outer {
  position: absolute;
  width: 160px;
  height: 160px;
  border-radius: 50%;
  border: 1px solid rgba(212, 168, 83, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: rgba(212, 168, 83, 0.6);
  letter-spacing: 4px;
  word-spacing: 2px;
}

.bagua-outer.spinning {
  animation: spinSlow 8s linear infinite;
}

.bagua-inner {
  position: relative;
  z-index: 1;
}

.bagua-inner.spinning .taiji {
  animation: spinReverse 4s linear infinite, glow 2s ease-in-out infinite;
}

.taiji {
  font-size: 64px;
  color: var(--color-gold);
  text-shadow: 0 0 20px rgba(212, 168, 83, 0.6), 0 0 40px rgba(212, 168, 83, 0.3);
  display: block;
}

/* 天干地支滚动 */
.ganzhi-scroll {
  display: flex;
  gap: 8px;
  height: 32px;
  overflow: hidden;
}

.ganzhi-char {
  font-family: var(--font-title);
  font-size: 20px;
  color: var(--color-gold);
  animation: charFadeIn 0.3s ease forwards;
  text-shadow: 0 0 8px rgba(212, 168, 83, 0.5);
}

/* 五行粒子 */
.wuxing-particles {
  display: flex;
  gap: 16px;
}

.wx-particle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
  animation: particlePulse 1.5s ease-in-out infinite;
  box-shadow: 0 0 12px currentColor;
}

.wx-particle.wx-金 { background: rgba(192,192,192,0.2); color: #C0C0C0; }
.wx-particle.wx-木 { background: rgba(76,175,80,0.2); color: #4CAF50; }
.wx-particle.wx-水 { background: rgba(33,150,243,0.2); color: #2196F3; }
.wx-particle.wx-火 { background: rgba(255,87,34,0.2); color: #FF5722; }
.wx-particle.wx-土 { background: rgba(255,152,0,0.2); color: #FF9800; }

/* 文案 */
.oracle-text {
  font-family: var(--font-title);
  font-size: 16px;
  color: rgba(212, 168, 83, 0.9);
  letter-spacing: 4px;
  text-align: center;
  min-height: 24px;
  animation: textBreath 2s ease-in-out infinite;
}

/* 进度条 */
.oracle-progress {
  width: 200px;
  height: 2px;
  background: rgba(212, 168, 83, 0.15);
  border-radius: 1px;
  overflow: hidden;
}

.oracle-progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--color-gold), var(--color-primary));
  border-radius: 1px;
  transition: width 0.3s ease;
  box-shadow: 0 0 8px rgba(212, 168, 83, 0.5);
}

/* 动画 */
@keyframes spinSlow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes spinReverse {
  from { transform: rotate(0deg); }
  to { transform: rotate(-360deg); }
}

@keyframes glow {
  0%, 100% { text-shadow: 0 0 20px rgba(212,168,83,0.6), 0 0 40px rgba(212,168,83,0.3); }
  50% { text-shadow: 0 0 30px rgba(212,168,83,0.9), 0 0 60px rgba(212,168,83,0.5), 0 0 80px rgba(196,26,26,0.3); }
}

@keyframes charFadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes particlePulse {
  0%, 100% { transform: scale(1); opacity: 0.7; }
  50% { transform: scale(1.2); opacity: 1; }
}

@keyframes textBreath {
  0%, 100% { opacity: 0.8; }
  50% { opacity: 1; }
}

/* 过渡 */
.oracle-fade-enter-active { transition: opacity 0.4s ease; }
.oracle-fade-leave-active { transition: opacity 0.6s ease; }
.oracle-fade-enter-from, .oracle-fade-leave-to { opacity: 0; }
</style>
