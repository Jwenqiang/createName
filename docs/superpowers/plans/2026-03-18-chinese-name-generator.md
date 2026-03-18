# 中文取名神器 Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个中国风/国潮风格的纯前端 H5 取名网站，支持新生儿取名、成人改名、公司/店铺起名、网名/笔名全场景，核心算法包含八字五行、三才五格、生肖宜忌、诗词典故全维度综合打分。

**Architecture:** Vue 3 + Vite + Vue Router 单页应用，Vant 4 组件库，所有算法纯 JS 前端实现。内置 JSON 数据文件（万年历、康熙笔画、五格吉凶表、生肖规则、诗词库、候选字库）。移动端优先响应式设计，断点 768px。

**Tech Stack:** Vue 3, Vite, Vue Router 4, Vant 4, unplugin-vue-components (自动导入), Vitest (测试)

---

## File Structure

```
createName/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.ico
├── src/
│   ├── main.js                    — 应用入口，注册 Vant 组件
│   ├── App.vue                    — 根组件，router-view
│   ├── router/
│   │   └── index.js               — 路由配置
│   ├── styles/
│   │   ├── variables.css           — 国潮主题 CSS 变量
│   │   └── global.css              — 全局样式、字体、装饰
│   ├── data/
│   │   ├── lunarCalendar.js        — 万年历农历数据
│   │   ├── kangxiStrokes.js        — 康熙笔画字典
│   │   ├── wugeTable.js            — 81 数理吉凶 + 三才配置表
│   │   ├── zodiacRules.js          — 12 生肖宜忌偏旁规则
│   │   ├── poems.js                — 精选诗词库
│   │   └── nameChars.js            — 取名候选字库
│   ├── core/
│   │   ├── bazi.js                 — 八字推算
│   │   ├── wuge.js                 — 五格计算
│   │   ├── zodiac.js               — 生肖宜忌
│   │   ├── poem.js                 — 诗词匹配
│   │   ├── generator.js            — 取名生成器
│   │   └── scorer.js               — 综合打分
│   ├── views/
│   │   ├── HomePage.vue            — 首页
│   │   ├── NameForm.vue            — 取名表单页
│   │   ├── ResultPage.vue          — 结果页
│   │   └── DetailPage.vue          — 名字详情页
│   └── components/
│       ├── ScoreRing.vue           — 圆形评分环
│       ├── WuxingChart.vue         — 五行分布图
│       ├── NameCard.vue            — 名字卡片
│       ├── TipModal.vue            — 赞赏弹窗
│       └── AppHeader.vue           — 页头组件
├── tests/
│   ├── core/
│   │   ├── bazi.test.js
│   │   ├── wuge.test.js
│   │   ├── zodiac.test.js
│   │   ├── poem.test.js
│   │   ├── generator.test.js
│   │   └── scorer.test.js
│   └── setup.js
└── docs/
    └── superpowers/
        ├── specs/
        │   └── 2026-03-18-chinese-name-generator-design.md
        └── plans/
            └── 2026-03-18-chinese-name-generator.md
```

---

## Chunk 1: 项目脚手架 + 主题样式 + 路由

### Task 1: 初始化 Vue 3 + Vite 项目

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `index.html`
- Create: `src/main.js`
- Create: `src/App.vue`

- [ ] **Step 1: 初始化项目并安装依赖**

```bash
cd D:/workspace/createName
npm create vite@latest . -- --template vue
npm install
npm install vant @vant/auto-import-resolver unplugin-vue-components vue-router@4
npm install -D vitest
```

- [ ] **Step 2: 配置 vite.config.js**

```js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from '@vant/auto-import-resolver'

export default defineConfig({
  plugins: [
    vue(),
    Components({
      resolvers: [VantResolver()]
    })
  ],
  test: {
    environment: 'node'
  }
})
```

- [ ] **Step 3: 配置 src/main.js 入口**

```js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'vant/lib/index.css'
import './styles/variables.css'
import './styles/global.css'

const app = createApp(App)
app.use(router)
app.mount('#app')
```

- [ ] **Step 4: 创建 src/App.vue**

```vue
<template>
  <router-view />
</template>

<script setup>
</script>
```

- [ ] **Step 5: 验证项目能启动**

```bash
npm run dev
# 预期：Vite 启动成功，显示 Local: http://localhost:5173/
```
按 Ctrl+C 停止。

- [ ] **Step 6: Commit**

```bash
git init
echo "node_modules\ndist\n.superpowers" > .gitignore
git add -A
git commit -m "chore: init Vue 3 + Vite project with Vant 4"
```

---

### Task 2: 国潮主题样式

**Files:**
- Create: `src/styles/variables.css`
- Create: `src/styles/global.css`

- [ ] **Step 1: 创建 CSS 变量文件 src/styles/variables.css**

```css
:root {
  /* 国潮主色 */
  --color-primary: #C41A1A;
  --color-gold: #D4A853;
  --color-bg: #FFF8F0;
  --color-card: #FFFFFF;
  --color-text: #2D2D2D;
  --color-text-secondary: #666666;
  --color-border: #F0E6D6;

  /* 五行颜色 */
  --color-metal: #C0C0C0;
  --color-wood: #4CAF50;
  --color-water: #2196F3;
  --color-fire: #FF5722;
  --color-earth: #FF9800;

  /* 字体 */
  --font-title: 'Noto Serif SC', 'SimSun', serif;
  --font-body: 'Noto Sans SC', 'Microsoft YaHei', sans-serif;

  /* 间距 */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;

  /* 圆角 */
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;

  /* 阴影 */
  --shadow-card: 0 2px 12px rgba(196, 26, 26, 0.08);

  /* 容器 */
  --max-width: 960px;
}
```

- [ ] **Step 2: 创建全局样式 src/styles/global.css**

```css
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-body);
  background-color: var(--color-bg);
  color: var(--color-text);
  -webkit-font-smoothing: antialiased;
}

/* 国潮装饰：祥云纹背景 */
.cloud-pattern {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Cpath d='M30 45c-8.3 0-15-6.7-15-15s6.7-15 15-15c4.1 0 7.8 1.7 10.5 4.4C42.8 16.7 46 13 50 13c5.5 0 10 4.5 10 10s-4.5 10-10 10h-1.5' fill='none' stroke='%23C41A1A' stroke-width='0.5' opacity='0.06'/%3E%3C/svg%3E");
}

/* 回纹边框 */
.border-pattern {
  border: 2px solid var(--color-primary);
  border-image: repeating-linear-gradient(
    90deg,
    var(--color-primary) 0px,
    var(--color-primary) 4px,
    transparent 4px,
    transparent 8px
  ) 2;
}

/* 容器 */
.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--spacing-md);
}

/* 卡片 */
.card {
  background: var(--color-card);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
}

/* 标题 */
h1, h2, h3 {
  font-family: var(--font-title);
  color: var(--color-primary);
}

/* 金色强调 */
.text-gold {
  color: var(--color-gold);
}

/* 响应式 */
@media (min-width: 768px) {
  .container {
    padding: 0 var(--spacing-xl);
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/styles/
git commit -m "feat: add Chinese traditional theme CSS variables and global styles"
```

---

### Task 3: Vue Router 配置

**Files:**
- Create: `src/router/index.js`
- Create: `src/views/HomePage.vue` (占位)
- Create: `src/views/NameForm.vue` (占位)
- Create: `src/views/ResultPage.vue` (占位)
- Create: `src/views/DetailPage.vue` (占位)

- [ ] **Step 1: 创建路由配置 src/router/index.js**

```js
import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Home', component: () => import('../views/HomePage.vue') },
  { path: '/form/:scene', name: 'Form', component: () => import('../views/NameForm.vue'), props: true },
  { path: '/result', name: 'Result', component: () => import('../views/ResultPage.vue') },
  { path: '/detail/:name', name: 'Detail', component: () => import('../views/DetailPage.vue'), props: true },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
```

注意使用 `createWebHashHistory` 而非 `createWebHistory`，因为静态部署（GitHub Pages）不支持 history 模式的 URL 回退。

- [ ] **Step 2: 创建四个占位视图**

`src/views/HomePage.vue`:
```vue
<template>
  <div class="container">
    <h1>中文取名神器</h1>
    <p>首页占位</p>
  </div>
</template>
```

`src/views/NameForm.vue`:
```vue
<template>
  <div class="container">
    <h1>取名表单</h1>
    <p>场景: {{ scene }}</p>
  </div>
</template>

<script setup>
defineProps({ scene: String })
</script>
```

`src/views/ResultPage.vue`:
```vue
<template>
  <div class="container">
    <h1>取名结果</h1>
    <p>结果页占位</p>
  </div>
</template>
```

`src/views/DetailPage.vue`:
```vue
<template>
  <div class="container">
    <h1>名字详情</h1>
    <p>名字: {{ name }}</p>
  </div>
</template>

<script setup>
defineProps({ name: String })
</script>
```

- [ ] **Step 3: 验证路由工作**

```bash
npm run dev
# 访问 http://localhost:5173/#/ 看到首页
# 访问 http://localhost:5173/#/form/baby 看到表单页
```

- [ ] **Step 4: Commit**

```bash
git add src/router/ src/views/
git commit -m "feat: add Vue Router with 4 placeholder views"
```

---

## Chunk 2: 核心数据文件

### Task 4: 万年历农历数据 (lunarCalendar.js)

**Files:**
- Create: `src/data/lunarCalendar.js`

- [ ] **Step 1: 创建万年历数据模块**

此文件包含 1900-2100 年的农历编码数据，每年用一个十六进制数编码闰月和大小月信息。同时包含天干地支常量和公历转农历的核心函数。

```js
/**
 * 万年历农历数据
 * 每年用一个十六进制数编码：
 * - 低4位：闰月月份（0表示无闰月）
 * - 5-16位：1-12月大小月标志（1=大月30天，0=小月29天）
 * - 17-20位：闰月大小（1=大月30天，0=小月29天）
 */

// 天干
export const TIAN_GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']

// 地支
export const DI_ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']

// 生肖
export const SHENG_XIAO = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪']

// 天干五行
export const GAN_WUXING = {
  '甲': '木', '乙': '木',
  '丙': '火', '丁': '火',
  '戊': '土', '己': '土',
  '庚': '金', '辛': '金',
  '壬': '水', '癸': '水'
}

// 地支五行
export const ZHI_WUXING = {
  '子': '水', '丑': '土', '寅': '木', '卯': '木',
  '辰': '土', '巳': '火', '午': '火', '未': '土',
  '申': '金', '酉': '金', '戌': '土', '亥': '水'
}

// 农历数据 1900-2100
export const LUNAR_INFO = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2, // 1900-1909
  0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977, // 1910-1919
  0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970, // 1920-1929
  0x06566, 0x0d4a0, 0x0ea50, 0x16a95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950, // 1930-1939
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557, // 1940-1949
  0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0, // 1950-1959
  0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0, // 1960-1969
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6, // 1970-1979
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570, // 1980-1989
  0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x05ac0, 0x0ab60, 0x096d5, 0x092e0, // 1990-1999
  0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5, // 2000-2009
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930, // 2010-2019
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530, // 2020-2029
  0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45, // 2030-2039
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0, // 2040-2049
  0x14b63, 0x09370, 0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06aa0, 0x1a6c4, 0x0aae0, // 2050-2059
  0x092e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4, // 2060-2069
  0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0, // 2070-2079
  0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160, // 2080-2089
  0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a4d0, 0x0d150, 0x0f252, // 2090-2099
  0x0d520 // 2100
]

// 农历 1900-01-31 为基准日
const LUNAR_BASE = new Date(1900, 0, 31)

/**
 * 获取某年闰月月份，0 表示无闰月
 */
export function leapMonth(year) {
  return LUNAR_INFO[year - 1900] & 0xf
}

/**
 * 获取某年闰月天数
 */
export function leapDays(year) {
  if (leapMonth(year)) {
    return (LUNAR_INFO[year - 1900] & 0x10000) ? 30 : 29
  }
  return 0
}

/**
 * 获取某年某月天数
 */
export function monthDays(year, month) {
  return (LUNAR_INFO[year - 1900] & (0x10000 >> month)) ? 30 : 29
}

/**
 * 获取某年农历总天数
 */
export function yearDays(year) {
  let sum = 348 // 12 * 29
  let info = LUNAR_INFO[year - 1900]
  for (let i = 0x8000; i > 0x8; i >>= 1) {
    sum += (info & i) ? 1 : 0
  }
  return sum + leapDays(year)
}

/**
 * 公历转农历
 * @param {number} year - 公历年
 * @param {number} month - 公历月 (1-12)
 * @param {number} day - 公历日
 * @returns {{ year, month, day, isLeap, yearGanZhi, monthGanZhi, dayGanZhi }}
 */
export function solarToLunar(year, month, day) {
  const date = new Date(year, month - 1, day)
  let offset = Math.floor((date - LUNAR_BASE) / 86400000)

  // 推算农历年
  let lunarYear = 1900
  let daysInYear
  for (; lunarYear < 2101 && offset > 0; lunarYear++) {
    daysInYear = yearDays(lunarYear)
    offset -= daysInYear
  }
  if (offset < 0) {
    offset += daysInYear
    lunarYear--
  }

  // 推算农历月
  const leap = leapMonth(lunarYear)
  let isLeap = false
  let lunarMonth = 1
  let daysInMonth
  for (; lunarMonth < 13 && offset > 0; lunarMonth++) {
    if (leap > 0 && lunarMonth === leap + 1 && !isLeap) {
      --lunarMonth
      isLeap = true
      daysInMonth = leapDays(lunarYear)
    } else {
      daysInMonth = monthDays(lunarYear, lunarMonth)
    }
    if (isLeap && lunarMonth === leap + 1) {
      isLeap = false
    }
    offset -= daysInMonth
  }
  if (offset < 0) {
    offset += daysInMonth
    lunarMonth--
  }
  if (offset === 0 && leap > 0 && lunarMonth === leap + 1) {
    if (isLeap) {
      isLeap = false
    } else {
      isLeap = true
      --lunarMonth
    }
  }

  const lunarDay = offset + 1

  return {
    year: lunarYear,
    month: lunarMonth,
    day: lunarDay,
    isLeap
  }
}

/**
 * 获取年柱天干地支
 */
export function yearGanZhi(year) {
  const ganIdx = (year - 4) % 10
  const zhiIdx = (year - 4) % 12
  return TIAN_GAN[ganIdx] + DI_ZHI[zhiIdx]
}

/**
 * 获取生肖
 */
export function getShengXiao(year) {
  return SHENG_XIAO[(year - 4) % 12]
}
