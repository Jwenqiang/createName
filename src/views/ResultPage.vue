<template>
  <div class="result-page container">
    <h2 class="page-title">取名结果</h2>
    <p class="result-summary" v-if="results.length">
      为您推荐 <span class="text-gold">{{ results.length }}</span> 个好名字
    </p>
    <p v-else class="empty-tip">暂无结果，请返回重新填写信息</p>

    <div class="name-grid">
      <div
        v-for="(item, idx) in results"
        :key="item.fullName"
        class="name-card card"
        :style="{ animationDelay: idx * 0.08 + 's' }"
        @click="goDetail(item)"
      >
        <div class="name-card-header">
          <span class="name-text">{{ item.fullName }}</span>
          <ScoreRing :score="item.score" :size="48" />
        </div>
        <div class="name-tags">
          <van-tag v-for="tag in item.tags" :key="tag" type="primary" plain size="medium">{{ tag }}</van-tag>
        </div>
      </div>
    </div>

    <div class="actions">
      <van-button type="primary" block @click="$router.back()">重新取名</van-button>
    </div>

    <!-- 赞赏 -->
    <div class="tip-section" @click="showTip = true">
      <p>觉得好用？请作者喝杯茶 🍵</p>
    </div>
    <TipModal v-model:show="showTip" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import ScoreRing from '../components/ScoreRing.vue'
import TipModal from '../components/TipModal.vue'

const router = useRouter()
const showTip = ref(false)

// 从 sessionStorage 获取结果
const results = computed(() => {
  try {
    return JSON.parse(sessionStorage.getItem('nameResults') || '[]')
  } catch {
    return []
  }
})

function goDetail(item) {
  sessionStorage.setItem('nameDetail', JSON.stringify(item))
  router.push(`/detail/${encodeURIComponent(item.fullName)}`)
}
</script>

<style scoped>
.result-page {
  padding-top: 24px;
  padding-bottom: 40px;
}

.page-title {
  text-align: center;
  margin-bottom: 8px;
}

.result-summary {
  text-align: center;
  color: var(--color-text-secondary);
  margin-bottom: 24px;
  font-size: 14px;
}

.empty-tip {
  text-align: center;
  color: var(--color-text-secondary);
  padding: 60px 0;
}

.name-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.name-card {
  cursor: pointer;
  transition: transform 0.2s;
  animation: cardSlideIn 0.5s ease both;
}

@keyframes cardSlideIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.name-card:active {
  transform: scale(0.98);
}

.name-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.name-text {
  font-family: var(--font-title);
  font-size: 24px;
  color: var(--color-primary);
  letter-spacing: 4px;
}

.name-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.actions {
  margin-bottom: 24px;
}

.tip-section {
  text-align: center;
  padding: 16px;
  color: var(--color-gold);
  cursor: pointer;
  font-size: 14px;
}

@media (min-width: 768px) {
  .name-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  .name-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(196, 26, 26, 0.12);
  }
}
</style>
