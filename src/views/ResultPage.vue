<template>
  <div class="result-page">
    <!-- 神秘背景层 -->
    <div class="bg-layer">
      <div class="bagua-bg">
        <div class="bagua-ring ring-1"></div>
        <div class="bagua-ring ring-2"></div>
        <div class="bagua-ring ring-3"></div>
        <div class="trigrams">
          <span v-for="(t, i) in '☰☱☲☳☴☵☶☷'" :key="i" class="trigram" :style="{ transform: `rotate(${i*45}deg) translateY(-42vh)` }">{{ t }}</span>
        </div>
      </div>
    </div>

    <div class="result-content">
      <!-- 顶部标题区 -->
      <div class="result-header">
        <div class="header-symbol">☯</div>
        <h2 class="page-title">天赐佳名</h2>
        <p class="result-summary" v-if="allResults.length">
          为您甄选 <span class="text-gold">{{ allResults.length }}</span> 个吉祥好名
          <template v-if="!paid">（预览 {{ FREE_LIMIT }} 个）</template>
        </p>
        <p v-else class="empty-tip">暂无结果，请返回重新填写信息</p>
      </div>

      <div class="name-grid">
        <!-- 免费可见的名字 -->
        <div
          v-for="(item, idx) in visibleResults"
          :key="item.fullName"
          class="name-card"
          :style="{ animationDelay: idx * 0.1 + 's' }"
          @click="goDetail(item)"
        >
          <div class="card-glow"></div>
          <div class="name-card-inner">
            <div class="name-card-header">
              <span class="name-text">{{ item.fullName }}</span>
              <ScoreRing :score="item.score" :size="48" />
            </div>
            <div class="name-tags">
              <span v-for="tag in item.tags" :key="tag" class="name-tag">{{ tag }}</span>
            </div>
          </div>
        </div>

        <!-- 模糊锁定的名字 -->
        <div
          v-for="(item, idx) in lockedResults"
          :key="'locked-' + item.fullName"
          class="name-card blurred-card"
          :style="{ animationDelay: (FREE_LIMIT + idx) * 0.1 + 's' }"
          @click="showQuotaModal = true"
        >
          <div class="name-card-inner">
            <div class="name-card-header">
              <span class="name-text">{{ item.fullName }}</span>
              <ScoreRing :score="item.score" :size="48" />
            </div>
            <div class="name-tags">
              <span class="name-tag locked-tag">🔒 解锁查看</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 免费用户解锁引导 -->
      <div v-if="!paid && lockedResults.length" class="unlock-banner" @click="showQuotaModal = true">
        <div class="unlock-banner-icon">🔓</div>
        <div class="unlock-banner-text">
          <h3>解锁全部 {{ allResults.length }} 个推荐名字</h3>
          <p>输入兑换码查看完整推荐列表</p>
        </div>
        <span class="unlock-banner-arrow">›</span>
      </div>

      <div class="actions">
        <button class="btn-restart" @click="$router.back()">
          <span class="btn-icon">☯</span>
          <span>重新取名</span>
        </button>
      </div>

      <!-- 赞赏横幅 - 底部 -->
      <div v-if="allResults.length" class="tip-banner" @click="showTip = true">
        <span class="tip-icon">🍵</span>
        <span class="tip-text">觉得好用？请作者喝杯茶</span>
        <span class="tip-arrow">›</span>
      </div>
    </div>

    <TipModal v-model:show="showTip" />
    <QuotaModal v-model:show="showQuotaModal" @redeemed="onRedeemed" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import ScoreRing from '../components/ScoreRing.vue'
import TipModal from '../components/TipModal.vue'
import QuotaModal from '../components/QuotaModal.vue'
import { isPaidUser } from '../core/quota.js'

const FREE_LIMIT = 5
const router = useRouter()
const showTip = ref(false)
const showQuotaModal = ref(false)
const paid = ref(isPaidUser())

// 从 sessionStorage 获取结果
const allResults = computed(() => {
  try {
    return JSON.parse(sessionStorage.getItem('nameResults') || '[]')
  } catch {
    return []
  }
})

const visibleResults = computed(() => {
  if (paid.value) return allResults.value
  return allResults.value.slice(0, FREE_LIMIT)
})

const lockedResults = computed(() => {
  if (paid.value) return []
  // 数据脱敏：只保留姓+星号，分数随机偏移，tags 替换
  return allResults.value.slice(FREE_LIMIT).map(item => ({
    fullName: item.fullName.charAt(0) + '✱✱',
    score: Math.min(99, Math.max(60, item.score + Math.round(Math.random() * 10 - 5))),
    tags: ['解锁查看'],
  }))
})

function goDetail(item) {
  sessionStorage.setItem('nameDetail', JSON.stringify(item))
  router.push(`/detail/${encodeURIComponent(item.fullName)}`)
}

function onRedeemed() {
  showQuotaModal.value = false
  paid.value = isPaidUser()
}
</script>

<style scoped>
/* ===== 页面整体 ===== */
.result-page {
  position: relative;
  min-height: 100vh;
  background: linear-gradient(160deg, #1a0e0e 0%, #2a1a1a 50%, #1a0e0e 100%);
  overflow: hidden;
}

/* ===== 八卦背景层 ===== */
.bg-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bagua-bg {
  position: relative;
  width: 90vh;
  height: 90vh;
}

.bagua-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid rgba(212,168,83,0.06);
}

.ring-1 { animation: ringRotate 60s linear infinite; }
.ring-2 { inset: 12%; border-style: dashed; border-color: rgba(196,26,26,0.05); animation: ringRotate 45s linear infinite reverse; }
.ring-3 { inset: 24%; border-color: rgba(212,168,83,0.04); animation: ringRotate 80s linear infinite; }

@keyframes ringRotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

.trigrams { position: absolute; inset: 0; animation: ringRotate 90s linear infinite; }
.trigram { position: absolute; top: 50%; left: 50%; font-size: 18px; color: rgba(212,168,83,0.08); transform-origin: 0 0; }

/* ===== 内容区 ===== */
.result-content {
  position: relative;
  z-index: 1;
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 24px var(--spacing-md) 40px;
}

/* ===== 顶部标题 ===== */
.result-header {
  text-align: center;
  padding-bottom: 28px;
}

.header-symbol {
  font-size: 40px;
  color: var(--color-gold);
  text-shadow: 0 0 24px rgba(212,168,83,0.4);
  animation: symbolPulse 4s ease-in-out infinite;
  margin-bottom: 8px;
}

@keyframes symbolPulse {
  0%, 100% { text-shadow: 0 0 24px rgba(212,168,83,0.3); }
  50% { text-shadow: 0 0 40px rgba(212,168,83,0.6), 0 0 60px rgba(196,26,26,0.15); }
}

.page-title {
  font-family: var(--font-title);
  font-size: 26px;
  color: var(--color-gold);
  letter-spacing: 8px;
  margin-bottom: 8px;
  text-shadow: 0 2px 12px rgba(212,168,83,0.2);
}

.result-summary {
  color: rgba(255,255,255,0.5);
  font-size: 14px;
}

.text-gold {
  color: var(--color-gold);
  font-weight: 600;
}

.empty-tip {
  color: rgba(255,255,255,0.4);
  padding: 60px 0;
}

/* ===== 名字卡片网格 ===== */
.name-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 28px;
}

.name-card {
  position: relative;
  cursor: pointer;
  border-radius: var(--radius-md);
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(212,168,83,0.12);
  backdrop-filter: blur(8px);
  transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
  animation: cardSlideIn 0.5s ease both;
  overflow: hidden;
}

.card-glow {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 30% 30%, rgba(212,168,83,0.06) 0%, transparent 60%);
  pointer-events: none;
  transition: opacity 0.3s;
  opacity: 0;
}

.name-card:hover .card-glow {
  opacity: 1;
}

@keyframes cardSlideIn {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

.name-card:active {
  transform: scale(0.98);
}

.name-card-inner {
  position: relative;
  padding: 18px 20px;
}

.name-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.name-text {
  font-family: var(--font-title);
  font-size: 24px;
  color: var(--color-gold);
  letter-spacing: 6px;
  text-shadow: 0 0 12px rgba(212,168,83,0.5), 0 0 30px rgba(212,168,83,0.2), 0 2px 4px rgba(0,0,0,0.3);
  transition: text-shadow 0.3s;
}

.name-card:hover .name-text {
  text-shadow: 0 0 16px rgba(212,168,83,0.7), 0 0 40px rgba(212,168,83,0.35), 0 0 60px rgba(212,168,83,0.15);
}

.name-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.name-tag {
  display: inline-block;
  padding: 3px 10px;
  font-size: 12px;
  color: #a08060;
  background: rgba(160,128,96,0.1);
  border: 1px solid rgba(160,128,96,0.2);
  border-radius: 20px;
  letter-spacing: 0.5px;
}

.locked-tag {
  color: rgba(255,255,255,0.35);
  background: rgba(255,255,255,0.04);
  border-color: rgba(255,255,255,0.1);
}

/* ===== 模糊卡片 ===== */
.blurred-card {
  filter: blur(5px);
  user-select: none;
}

.blurred-card .name-card-inner {
  opacity: 0.5;
}

/* ===== 解锁横幅 ===== */
.unlock-banner {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  margin-bottom: 28px;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid rgba(212,168,83,0.2);
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, rgba(212,168,83,0.08), rgba(196,26,26,0.04));
  backdrop-filter: blur(8px);
}

.unlock-banner:hover {
  border-color: rgba(212,168,83,0.45);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(212,168,83,0.12);
}

.unlock-banner:active { transform: scale(0.98); }

.unlock-banner-icon { font-size: 28px; flex-shrink: 0; }

.unlock-banner-text { flex: 1; }

.unlock-banner-text h3 {
  font-size: 15px;
  color: var(--color-gold);
  margin-bottom: 4px;
  letter-spacing: 1px;
}

.unlock-banner-text p {
  font-size: 12px;
  color: rgba(255,255,255,0.4);
}

.unlock-banner-arrow {
  font-size: 22px;
  color: var(--color-gold);
  opacity: 0.4;
  transition: opacity 0.2s, transform 0.2s;
  flex-shrink: 0;
}

.unlock-banner:hover .unlock-banner-arrow { opacity: 1; transform: translateX(3px); }

/* ===== 重新取名按钮 ===== */
.actions {
  margin-bottom: 28px;
}

.btn-restart {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  padding: 14px 0;
  font-size: 16px;
  font-family: var(--font-title);
  letter-spacing: 4px;
  color: var(--color-gold);
  background: transparent;
  border: 1px solid rgba(212,168,83,0.3);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
}

.btn-restart::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(212,168,83,0.08), rgba(196,26,26,0.06));
  opacity: 0;
  transition: opacity 0.3s;
}

.btn-restart:hover {
  border-color: rgba(212,168,83,0.6);
  box-shadow: 0 0 20px rgba(212,168,83,0.1);
}

.btn-restart:hover::before {
  opacity: 1;
}

.btn-restart:active {
  transform: scale(0.98);
}

.btn-icon {
  font-size: 20px;
  position: relative;
  transition: transform 0.6s;
}

.btn-restart:hover .btn-icon {
  transform: rotate(180deg);
}

.btn-restart span {
  position: relative;
}

/* ===== 赞赏横幅 ===== */
.tip-banner {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  margin-bottom: 20px;
  background: rgba(212,168,83,0.06);
  border: 1px solid rgba(212,168,83,0.15);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.25s;
}

.tip-banner:hover {
  border-color: rgba(212,168,83,0.35);
  background: rgba(212,168,83,0.1);
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(212,168,83,0.1);
}

.tip-banner:active {
  transform: scale(0.98);
}

.tip-icon {
  font-size: 22px;
  flex-shrink: 0;
}

.tip-text {
  flex: 1;
  font-size: 14px;
  color: var(--color-gold);
  font-weight: 500;
  letter-spacing: 1px;
  opacity: 0.8;
}

.tip-arrow {
  font-size: 18px;
  color: var(--color-gold);
  opacity: 0.4;
  transition: opacity 0.2s, transform 0.2s;
  flex-shrink: 0;
}

.tip-banner:hover .tip-arrow {
  opacity: 1;
  transform: translateX(3px);
}

/* ===== PC 端适配 ===== */
@media (min-width: 768px) {
  .result-content {
    max-width: 1200px;
    padding-top: 48px;
    padding-bottom: 60px;
  }

  .result-header {
    padding-bottom: 40px;
  }

  .header-symbol {
    font-size: 52px;
  }

  .page-title {
    font-size: 34px;
    letter-spacing: 12px;
  }

  .result-summary {
    font-size: 16px;
  }

  .name-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-bottom: 40px;
  }

  .name-card:hover {
    transform: translateY(-6px);
    border-color: rgba(212,168,83,0.35);
    box-shadow: 0 16px 40px rgba(0,0,0,0.3), 0 0 20px rgba(212,168,83,0.08);
  }

  .name-card-inner {
    padding: 24px;
  }

  .name-card-header {
    margin-bottom: 16px;
  }

  .name-text {
    font-size: 28px;
    letter-spacing: 8px;
  }

  .name-tag {
    font-size: 13px;
    padding: 4px 12px;
  }

  .unlock-banner {
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 40px;
    padding: 22px 28px;
  }

  .unlock-banner-icon { font-size: 32px; }
  .unlock-banner-text h3 { font-size: 17px; }
  .unlock-banner-text p { font-size: 14px; }

  .actions {
    max-width: 400px;
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 40px;
  }

  .btn-restart {
    padding: 16px 0;
    font-size: 17px;
    letter-spacing: 6px;
  }

  .tip-banner {
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
    padding: 16px 20px;
  }

  .tip-icon { font-size: 26px; }
  .tip-text { font-size: 15px; }
}

@media (min-width: 1024px) {
  .name-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }
}
</style>
