<template>
  <div class="home-page" :class="{ entered, 'no-anim': animated }">
    <!-- 八卦背景 -->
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

    <div class="container">
      <!-- Hero 紧凑 -->
      <header class="hero">
        <div class="hero-symbol" aria-hidden="true">☯</div>
        <h1 class="hero-title">
          <span v-for="(c, i) in '中文取名神器'" :key="i" class="t-char" :style="{ animationDelay: 0.2 + i * 0.08 + 's' }">{{ c }}</span>
        </h1>
        <p class="hero-sub">生辰八字 · 三才五格 · 诗词典故 · 全维度智能取名</p>
        <p class="hero-desc">专业的中文起名工具，结合传统文化与现代算法，为宝宝、成人、公司提供吉祥好名</p>
      </header>

      <!-- 场景入口 -->
      <section class="scene-section">
        <h2 class="section-title scene-title" :style="{ animationDelay: '0.75s' }">起名服务</h2>
        <div class="scene-grid">
          <div
            v-for="(item, idx) in scenes"
            :key="item.key"
            class="scene-card"
            :style="{ animationDelay: 0.8 + idx * 0.08 + 's' }"
            @click="item.key === 'score' ? $router.push('/score') : $router.push(`/form/${item.key}`)"
          >
            <span class="sc-icon">{{ item.icon }}</span>
            <div class="sc-info">
              <h3>{{ item.title }}</h3>
              <p>{{ item.desc }}</p>
            </div>
            <span class="sc-arrow">›</span>
          </div>
        </div>
      </section>

      <!-- 为什么选择我们 -->
      <section class="features-section">
        <h2 class="section-title" :style="{ animationDelay: '1.3s' }">为什么选择我们</h2>
        <div class="feature-grid">
          <div
            v-for="(f, idx) in features"
            :key="f.title"
            class="feature-card"
            :style="{ animationDelay: 1.4 + idx * 0.08 + 's' }"
          >
            <div class="feature-icon-wrap">
              <span class="feature-icon">{{ f.icon }}</span>
            </div>
            <div class="feature-text">
              <h4>{{ f.title }}</h4>
              <p>{{ f.desc }}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const entered = ref(false)
const animated = ref(false)

onMounted(() => {
  const key = 'cname_home_animated'
  if (sessionStorage.getItem(key)) {
    // 非首次：跳过动画，直接显示
    entered.value = true
    animated.value = true
  } else {
    // 首次：播放动画
    requestAnimationFrame(() => { entered.value = true })
    sessionStorage.setItem(key, '1')
  }
})

const scenes = [
  { key: 'baby', icon: '👒', title: '新生儿取名', desc: '八字五行分析，取吉名' },
  { key: 'adult', icon: '🎋', title: '成人改名', desc: '旺运好名，新篇章' },
  { key: 'company', icon: '🏮', title: '公司/店铺', desc: '好名旺财，事业兴' },
  { key: 'nickname', icon: '🪭', title: '网名/笔名', desc: '诗意独特，过目不忘' },
  { key: 'score', icon: '🔮', title: '姓名测评', desc: '打分 + 谐音 + 建议' },
]

const features = [
  { icon: '☯', title: '八字五行', desc: '精准推算生辰八字，分析五行缺失' },
  { icon: '卦', title: '三才五格', desc: '康熙笔画，81数理吉凶判定' },
  { icon: '龙', title: '生肖宜忌', desc: '12生肖喜忌用字，趋吉避凶' },
  { icon: '诗', title: '诗词典故', desc: '诗经楚辞唐诗宋词，底蕴深厚' },
]
</script>

<style scoped>
.home-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  padding: 16px 0;
}

/* ===== 八卦背景 ===== */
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
  border: 1px solid rgba(212,168,83,0.08);
}

.ring-1 { animation: ringRotate 60s linear infinite; }
.ring-2 { inset: 12%; border-style: dashed; border-color: rgba(196,26,26,0.06); animation: ringRotate 45s linear infinite reverse; }
.ring-3 { inset: 24%; border-color: rgba(212,168,83,0.05); animation: ringRotate 80s linear infinite; }

@keyframes ringRotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

.trigrams { position: absolute; inset: 0; animation: ringRotate 90s linear infinite; }
.trigram { position: absolute; top: 50%; left: 50%; font-size: 18px; color: rgba(212,168,83,0.1); transform-origin: 0 0; }

.container { position: relative; z-index: 1; max-width: var(--max-width); padding: 0 var(--spacing-md); margin: 0 auto; }

/* ===== Hero ===== */
.hero {
  text-align: center;
  padding: 28px 0 24px;
}

.hero-symbol {
  font-size: 48px;
  color: var(--color-gold);
  opacity: 0;
  text-shadow: 0 0 24px rgba(212,168,83,0.3);
}

.entered .hero-symbol {
  animation: symbolIn 0.8s ease forwards, baguaGlow 4s ease-in-out 0.8s infinite;
}

@keyframes symbolIn {
  0% { opacity: 0; transform: rotate(-180deg) scale(0.4); }
  100% { opacity: 1; transform: rotate(0deg) scale(1); }
}

@keyframes baguaGlow {
  0%, 100% { text-shadow: 0 0 24px rgba(212,168,83,0.3); }
  50% { text-shadow: 0 0 40px rgba(212,168,83,0.6), 0 0 60px rgba(196,26,26,0.15); }
}

.hero-title {
  font-size: 32px;
  letter-spacing: 6px;
  margin: 8px 0 4px;
  display: flex;
  justify-content: center;
  gap: 2px;
}

.t-char { display: inline-block; opacity: 0; }
.entered .t-char { animation: charIn 0.4s ease forwards; }

@keyframes charIn {
  0% { opacity: 0; transform: translateY(-14px); }
  100% { opacity: 1; transform: translateY(0); }
}

.hero-sub {
  font-size: 13px;
  color: var(--color-text-secondary);
  letter-spacing: 2px;
  opacity: 0;
}

.entered .hero-sub { animation: fadeUp 0.4s ease 0.7s forwards; }

.hero-desc {
  font-size: 12px;
  color: var(--color-text-secondary);
  margin-top: 8px;
  opacity: 0;
  line-height: 1.6;
}

.entered .hero-desc { animation: fadeUp 0.4s ease 0.75s forwards; }

@keyframes fadeUp {
  0% { opacity: 0; transform: translateY(6px); }
  100% { opacity: 1; transform: translateY(0); }
}

/* ===== Scene Section ===== */
.scene-section { margin-bottom: 28px; }
.scene-title { margin-bottom: 12px; }

/* ===== Scene Grid ===== */
.scene-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.scene-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 16px;
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(8px);
  border-radius: var(--radius-md);
  box-shadow: 0 2px 8px rgba(196,26,26,0.05);
  cursor: pointer;
  opacity: 0;
  transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
}

.entered .scene-card { animation: cardIn 0.4s ease forwards; }

@keyframes cardIn {
  0% { opacity: 0; transform: translateX(-16px); }
  100% { opacity: 1; transform: translateX(0); }
}

.scene-card:hover { background: #fff; box-shadow: 0 4px 16px rgba(196,26,26,0.1); transform: translateX(4px); }
.scene-card:active { transform: scale(0.98); }

.sc-icon {
  font-size: 24px;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: linear-gradient(135deg, rgba(196,26,26,0.06), rgba(212,168,83,0.06));
}

.sc-info { flex: 1; min-width: 0; }
.sc-info h3 { font-size: 14px; margin-bottom: 1px; letter-spacing: 1px; }
.sc-info p { font-size: 11px; color: var(--color-text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.sc-arrow { font-size: 20px; color: var(--color-gold); opacity: 0.4; transition: opacity 0.2s, transform 0.2s; flex-shrink: 0; }
.scene-card:hover .sc-arrow { opacity: 1; transform: translateX(3px); }

/* ===== Features ===== */
.features-section { margin-bottom: 20px; }

.section-title {
  text-align: center;
  font-size: 18px;
  margin-bottom: 16px;
  letter-spacing: 3px;
  opacity: 0;
}

.entered .section-title { animation: fadeUp 0.4s ease forwards; }

.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.feature-card {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255,255,255,0.8);
  backdrop-filter: blur(8px);
  border-radius: var(--radius-sm);
  padding: 14px;
  box-shadow: 0 1px 4px rgba(196,26,26,0.04);
  opacity: 0;
}

.entered .feature-card { animation: cardIn 0.4s ease forwards; }

.feature-icon-wrap {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.feature-icon { font-size: 16px; color: #fff; }

.feature-text h4 { font-size: 14px; color: var(--color-text); margin-bottom: 2px; }
.feature-text p { font-size: 12px; color: var(--color-text-secondary); line-height: 1.5; }

/* ===== PC 端 ===== */
@media (min-width: 768px) {
  .home-page {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .hero { padding: 32px 0 28px; }
  .hero-symbol { font-size: 56px; }
  .hero-title { font-size: 42px; letter-spacing: 10px; }
  .hero-sub { font-size: 15px; }

  .scene-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 12px;
  }

  .scene-card {
    flex-direction: column;
    text-align: center;
    padding: 22px 12px;
    gap: 8px;
  }

  .scene-card:hover { transform: translateY(-4px); }
  .sc-info p { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .sc-arrow { display: none; }

  .feature-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
  }

  .feature-card {
    flex-direction: column;
    text-align: center;
    padding: 20px 12px;
    gap: 8px;
  }

  .feature-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(196,26,26,0.08);
    transition: transform 0.2s, box-shadow 0.2s;
  }

  .section-title { font-size: 20px; margin-bottom: 16px; }
}

/* ===== 小屏微调 ===== */
@media (max-height: 700px) {
  .hero { padding: 12px 0 10px; }
  .hero-symbol { font-size: 32px; }
  .hero-title { font-size: 24px; }
  .scene-card { padding: 10px 14px; }
  .sc-icon { width: 34px; height: 34px; font-size: 20px; }
  .feature-grid { gap: 6px; }
  .feature-card { padding: 8px 10px; }
  .section-title { font-size: 14px; margin-bottom: 8px; }
}

/* ===== 跳过入场动画 ===== */
.no-anim .hero-symbol {
  opacity: 1;
  animation: baguaGlow 4s ease-in-out infinite !important;
}
.no-anim .t-char { opacity: 1; animation: none !important; }
.no-anim .hero-sub,
.no-anim .hero-desc { opacity: 1; animation: none !important; }
.no-anim .section-title { opacity: 1; animation: none !important; }
.no-anim .scene-card { opacity: 1; animation: none !important; }
.no-anim .feature-card { opacity: 1; animation: none !important; }
</style>
