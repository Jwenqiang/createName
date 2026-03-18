<template>
  <div class="detail-page container">
    <van-nav-bar title="名字详情" left-arrow @click-left="$router.back()" />

    <div class="name-header card">
      <h1 class="detail-name">{{ detail.fullName }}</h1>
      <ScoreRing :score="detail.score" :size="72" />
      <p class="score-label">综合评分</p>
      <van-button size="small" plain type="primary" @click="copyName">复制名字</van-button>
    </div>

    <van-tabs v-model:active="activeTab" sticky swipeable>
      <!-- 五行分析 -->
      <van-tab title="五行分析">
        <div class="tab-content card">
          <h3>八字信息</h3>
          <div class="bazi-row" v-if="detail.bazi">
            <div v-for="(pillar, i) in detail.bazi.pillars" :key="i" class="bazi-pillar">
              <span class="pillar-label">{{ ['年柱','月柱','日柱','时柱'][i] }}</span>
              <span class="pillar-value">{{ pillar }}</span>
            </div>
          </div>
          <h3>五行分布</h3>
          <WuxingChart :wuxing="detail.wuxing || {}" />
          <p class="wuxing-tip" v-if="detail.wuxingLack">
            五行缺 <span class="text-gold">{{ detail.wuxingLack.join('、') }}</span>，此名字有效补充
          </p>
        </div>
      </van-tab>

      <!-- 五格分析 -->
      <van-tab title="五格分析">
        <div class="tab-content card">
          <div v-if="detail.wuge" class="wuge-list">
            <div v-for="key in ['天格','人格','地格','总格','外格']" :key="key" class="wuge-item">
              <span class="wuge-name">{{ key }}</span>
              <span class="wuge-num">{{ detail.wuge[key]?.value }}画</span>
              <van-tag :type="detail.wuge[key]?.luck === '吉' ? 'success' : detail.wuge[key]?.luck === '半吉' ? 'warning' : 'danger'" size="medium">
                {{ detail.wuge[key]?.luck }}
              </van-tag>
              <span class="wuge-desc">{{ detail.wuge[key]?.desc }}</span>
            </div>
            <div v-if="detail.wuge.sancai" class="sancai-row">
              <span class="wuge-name">三才</span>
              <span class="sancai-detail">{{ detail.wuge.sancaiDetail }}</span>
              <van-tag :type="detail.wuge.sancai === '吉' ? 'success' : detail.wuge.sancai === '半吉' ? 'warning' : 'danger'" size="medium">
                {{ detail.wuge.sancai }}
              </van-tag>
            </div>
          </div>
        </div>
      </van-tab>

      <!-- 生肖宜忌 -->
      <van-tab title="生肖宜忌">
        <div class="tab-content card">
          <p v-if="detail.zodiac">
            生肖属 <span class="text-gold">{{ detail.zodiac.animal }}</span>
          </p>
          <div v-if="detail.zodiac" class="zodiac-analysis">
            <div class="zodiac-good" v-if="detail.zodiac.good.length">
              <h4>✅ 宜用</h4>
              <p>{{ detail.zodiac.good.join('、') }}</p>
            </div>
            <div class="zodiac-bad" v-if="detail.zodiac.bad.length">
              <h4>❌ 忌用</h4>
              <p>{{ detail.zodiac.bad.join('、') }}</p>
            </div>
            <p class="zodiac-result">{{ detail.zodiac.summary }}</p>
          </div>
        </div>
      </van-tab>

      <!-- 诗词出处 -->
      <van-tab title="诗词出处">
        <div class="tab-content card">
          <div v-if="detail.poem" class="poem-section">
            <h3>{{ detail.poem.title }}</h3>
            <p class="poem-author">{{ detail.poem.dynasty }} · {{ detail.poem.author }}</p>
            <p class="poem-content" v-html="detail.poem.highlightedContent"></p>
          </div>
          <p v-else class="empty-tip">此名字暂无诗词典故出处</p>
        </div>
      </van-tab>
    </van-tabs>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { showToast } from 'vant'
import ScoreRing from '../components/ScoreRing.vue'
import WuxingChart from '../components/WuxingChart.vue'

const activeTab = ref(0)

const detail = computed(() => {
  try {
    return JSON.parse(sessionStorage.getItem('nameDetail') || '{}')
  } catch {
    return {}
  }
})

function copyName() {
  if (navigator.clipboard && detail.value.fullName) {
    navigator.clipboard.writeText(detail.value.fullName)
    showToast('已复制到剪贴板')
  }
}
</script>

<style scoped>
.detail-page {
  padding-bottom: 40px;
}

.name-header {
  text-align: center;
  padding: 32px 16px;
  margin-top: 12px;
  animation: headerFadeIn 0.6s ease;
}

@keyframes headerFadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

.detail-name {
  font-size: 36px;
  letter-spacing: 8px;
  margin-bottom: 16px;
}

.score-label {
  font-size: 13px;
  color: var(--color-text-secondary);
  margin: 8px 0 16px;
}

.tab-content {
  margin-top: 12px;
  animation: tabContentFadeIn 0.4s ease;
}

@keyframes tabContentFadeIn {
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
}

.tab-content h3 {
  font-size: 16px;
  margin-bottom: 12px;
}

.bazi-row {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
}

.bazi-pillar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.pillar-label {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.pillar-value {
  font-family: var(--font-title);
  font-size: 20px;
  color: var(--color-primary);
}

.wuxing-tip {
  margin-top: 12px;
  font-size: 14px;
  text-align: center;
}

.wuge-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.wuge-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  border-bottom: 1px solid var(--color-border);
}

.wuge-name {
  font-weight: 500;
  min-width: 48px;
}

.wuge-num {
  color: var(--color-text-secondary);
  font-size: 13px;
  min-width: 40px;
}

.wuge-desc {
  font-size: 13px;
  color: var(--color-text-secondary);
  flex: 1;
}

.sancai-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 0 0;
  border-top: 1px solid var(--color-border);
  margin-top: 4px;
}

.sancai-detail {
  color: var(--color-text-secondary);
  font-size: 13px;
}

.zodiac-analysis {
  margin-top: 12px;
}

.zodiac-good, .zodiac-bad {
  margin-bottom: 12px;
}

.zodiac-good h4 {
  color: var(--color-wood);
  margin-bottom: 4px;
}

.zodiac-bad h4 {
  color: var(--color-fire);
  margin-bottom: 4px;
}

.zodiac-result {
  margin-top: 8px;
  padding: 12px;
  background: var(--color-bg);
  border-radius: var(--radius-sm);
  font-size: 14px;
}

.poem-section {
  text-align: center;
}

.poem-author {
  color: var(--color-text-secondary);
  font-size: 13px;
  margin-bottom: 12px;
}

.poem-content {
  font-family: var(--font-title);
  font-size: 16px;
  line-height: 2;
  white-space: pre-line;
}

.empty-tip {
  text-align: center;
  color: var(--color-text-secondary);
  padding: 40px 0;
}
</style>
