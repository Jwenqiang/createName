<template>
  <div class="score-page container">
    <div class="page-header">
      <span class="back-btn" @click="result ? reset() : $router.back()">← 返回</span>
      <h2 class="page-title">姓名测评</h2>
    </div>

    <!-- 输入表单 -->
    <div v-if="!result" class="form-card card">
      <form v-if="isPC" class="pc-form" @submit.prevent="onSubmit">
        <div class="form-grid">
          <div class="form-group form-group-wide">
            <label>完整姓名</label>
            <input v-model="form.fullName" type="text" placeholder="请输入完整姓名（2-4字）" required class="pc-input" />
          </div>
          <div class="form-group">
            <label>姓氏字数</label>
            <CustomSelect v-model="form.surnameLen" :options="[{text:'单姓（如：王）',value:1},{text:'复姓（如：欧阳）',value:2}]" placeholder="请选择" />
          </div>
          <div class="form-group">
            <label>性别</label>
            <CustomSelect v-model="form.gender" :options="[{text:'男',value:'男'},{text:'女',value:'女'}]" placeholder="请选择" />
          </div>
          <div class="form-group form-group-wide">
            <label>出生日期</label>
            <div class="calendar-type-switch">
              <label class="radio-label">
                <input type="radio" v-model="form.calendarType" value="solar" />
                <span>新历</span>
              </label>
              <label class="radio-label">
                <input type="radio" v-model="form.calendarType" value="lunar" />
                <span>农历</span>
              </label>
            </div>
            <div class="date-selects">
              <CustomSelect v-model="form._year" :options="yearOptions" placeholder="年" />
              <CustomSelect v-model="form._month" :options="monthOptions" placeholder="月" />
              <CustomSelect v-model="form._day" :options="dayOptions" placeholder="日" />
            </div>
            <p v-if="dateConversion" class="date-conversion">{{ dateConversion }}</p>
          </div>
          <div class="form-group">
            <label>出生时辰</label>
            <CustomSelect v-model="form._hour" :options="timeOptions" placeholder="请选择时辰" />
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" class="submit-btn" :disabled="loading">{{ loading ? '测评中...' : '开始测评' }}</button>
        </div>
      </form>

      <van-form v-else @submit="onSubmit">
        <van-cell-group inset>
          <van-field v-model="form.fullName" label="完整姓名" placeholder="请输入完整姓名（2-4字）" :rules="[{required:true,message:'请输入姓名'}]" />
          <van-field v-model="form.surnameLenText" is-link readonly label="姓氏字数" :placeholder="form.surnameLenText||'请选择'" @click="showSurnameLen=true" />
          <van-popup v-model:show="showSurnameLen" position="bottom" round>
            <van-picker :columns="[{text:'单姓',value:1},{text:'复姓',value:2}]" @confirm="({selectedValues})=>{form.surnameLen=selectedValues[0];form.surnameLenText=selectedValues[0]===1?'单姓':'复姓';showSurnameLen=false}" @cancel="showSurnameLen=false" />
          </van-popup>
          <van-field v-model="form.gender" is-link readonly label="性别" :placeholder="form.gender||'请选择'" @click="showGender=true" />
          <van-popup v-model:show="showGender" position="bottom" round>
            <van-picker :columns="[{text:'男',value:'男'},{text:'女',value:'女'}]" @confirm="({selectedValues})=>{form.gender=selectedValues[0];showGender=false}" @cancel="showGender=false" />
          </van-popup>
          <van-field :model-value="form.calendarType === 'lunar' ? '农历' : '新历'" is-link readonly label="历法" @click="showCalendarType=true" />
          <van-popup v-model:show="showCalendarType" position="bottom" round>
            <van-picker :columns="[{text:'新历',value:'solar'},{text:'农历',value:'lunar'}]" @confirm="({selectedValues})=>{form.calendarType=selectedValues[0];showCalendarType=false}" @cancel="showCalendarType=false" />
          </van-popup>
          <van-field v-model="form.birthDate" is-link readonly label="出生日期" :placeholder="form.birthDate||'请选择'" @click="showDate=true" />
          <van-popup v-model:show="showDate" position="bottom" round>
            <van-date-picker @confirm="onDateConfirm" @cancel="showDate=false" :min-date="new Date(1940,0,1)" :max-date="new Date()" />
          </van-popup>
          <van-field v-if="dateConversion" :model-value="dateConversion" label="对应日期" readonly />
          <van-field v-model="form.birthTimeText" is-link readonly label="出生时辰" :placeholder="form.birthTimeText||'请选择'" @click="showTime=true" />
          <van-popup v-model:show="showTime" position="bottom" round>
            <van-picker :columns="timeColumns" @confirm="onTimeConfirm" @cancel="showTime=false" />
          </van-popup>
        </van-cell-group>
        <div class="form-actions">
          <van-button type="primary" block native-type="submit" :loading="loading">开始测评</van-button>
        </div>
      </van-form>
    </div>

    <!-- 测评结果 -->
    <div v-if="result" class="result-section">
      <!-- 总分 -->
      <div class="total-score-card card">
        <h1 class="result-name">{{ form.fullName }}</h1>
        <div class="total-score-ring">
          <ScoreRing :score="result.totalScore" :size="100" />
        </div>
        <p class="score-verdict">{{ verdict }}</p>
        <p class="score-pinyin">拼音：{{ result.pinyin }}</p>
      </div>

      <!-- 各维度得分 -->
      <div class="dimension-cards">
        <div v-for="dim in dimensions" :key="dim.key" class="dim-card card">
          <div class="dim-header">
            <span class="dim-icon">{{ dim.icon }}</span>
            <span class="dim-title">{{ dim.title }}</span>
            <ScoreRing :score="dim.score" :size="40" />
          </div>
          <p class="dim-desc">{{ dim.desc }}</p>
          <div v-if="dim.details && dim.details.length" class="dim-details" :class="{ 'blurred-content': !paid }">
            <p v-for="(d, i) in dim.details" :key="i" class="dim-detail-item">{{ d }}</p>
          </div>
        </div>
      </div>

      <!-- 谐音分析 -->
      <div class="homophone-card card">
        <h3><span class="dim-icon">🔊</span> 谐音分析</h3>
        <div class="homo-score-row">
          <span>谐音评分</span>
          <ScoreRing :score="result.homophone.score" :size="40" />
        </div>
        <div :class="{ 'blurred-content': !paid }">
          <div v-if="homophoneData.positives.length" class="homo-section">
            <h4 class="homo-good">✅ 正面谐音</h4>
            <p v-for="(p, i) in homophoneData.positives" :key="'p'+i" class="homo-item">{{ p.desc }}</p>
          </div>
          <div v-if="homophoneData.negatives.length" class="homo-section">
            <h4 class="homo-bad">⚠️ 负面谐音</h4>
            <p v-for="(n, i) in homophoneData.negatives" :key="'n'+i" class="homo-item">{{ n.desc }}</p>
          </div>
          <div v-if="homophoneData.combinations.length" class="homo-section">
            <h4 class="homo-bad">⚠️ 连读谐音</h4>
            <p v-for="(c, i) in homophoneData.combinations" :key="'c'+i" class="homo-item">"{{ c.chars }}" → {{ c.meaning }}</p>
          </div>
          <div class="homo-suggestions">
            <h4>💡 建议</h4>
            <p v-for="(s, i) in homophoneData.suggestions" :key="'s'+i" class="suggestion-item">{{ s }}</p>
          </div>

          <!-- 同音推荐名字 -->
          <div v-if="homophoneData.homoAlternatives && homophoneData.homoAlternatives.length" class="homo-alts">
            <h4>🔄 同音好名推荐</h4>
            <p class="homo-alts-desc">读音相同，换字优化五行和五格：</p>
            <div class="homo-alt-grid">
              <div v-for="alt in homophoneData.homoAlternatives" :key="alt.name" class="homo-alt-item" @click="paid && goDetail(alt)">
                <div class="homo-alt-top">
                  <span class="homo-alt-name">{{ alt.name }}</span>
                  <ScoreRing :score="alt.score" :size="32" />
                </div>
                <p class="homo-alt-pinyin">{{ alt.pinyin }}</p>
                <p class="homo-alt-reason">{{ alt.reason }}</p>
                <div class="homo-alt-tags">
                  <van-tag v-for="tag in alt.tags" :key="tag" type="primary" plain size="small">{{ tag }}</van-tag>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 改名建议 -->
      <div v-if="alternativesData.length" class="alternatives-card card">
        <h3><span class="dim-icon">✨</span> 优化建议名</h3>
        <p class="alt-desc">基于当前姓名的五行和谐音分析，推荐以下替代名字：</p>
        <div class="alt-grid" :class="{ 'blurred-content': !paid }">
          <div v-for="alt in alternativesData" :key="alt.name" class="alt-item" @click="paid && goDetail(alt)">
            <span class="alt-name">{{ alt.name }}</span>
            <ScoreRing :score="alt.score" :size="32" />
            <div class="alt-tags">
              <van-tag v-for="tag in alt.tags" :key="tag" type="primary" plain size="small">{{ tag }}</van-tag>
            </div>
          </div>
        </div>
      </div>

      <!-- 免费用户解锁引导 -->
      <div v-if="!paid" class="unlock-banner card" @click="showQuotaModal = true">
        <div class="unlock-banner-icon">🔓</div>
        <div class="unlock-banner-text">
          <h3>解锁完整分析报告</h3>
          <p>输入兑换码查看详细五行、谐音、改名建议等内容</p>
        </div>
        <span class="unlock-banner-arrow">›</span>
      </div>

      <div class="form-actions">
        <button class="submit-btn" @click="reset">重新测评</button>
      </div>

      <!-- 赞赏横幅 - 底部 -->
      <div class="tip-banner" @click="showTip = true">
        <span class="tip-icon">🍵</span>
        <span class="tip-text">觉得好用？请作者喝杯茶</span>
        <span class="tip-arrow">›</span>
      </div>

      <TipModal v-model:show="showTip" />
    </div>

    <OracleLoading :show="showOracle" @complete="onOracleComplete" />
    <QuotaModal v-model:show="showQuotaModal" @redeemed="onRedeemed" />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { analyzeBazi } from '../core/bazi.js'
import { calculateWuge, wugeScore } from '../core/wuge.js'
import { analyzeZodiac, zodiacScore } from '../core/zodiac.js'
import { matchPoem, poemScore } from '../core/poem.js'
import { calculateTotalScore, wuxingMatchScore, meaningScore } from '../core/scorer.js'
import { analyzeHomophone, getHomophoneSuggestions, getNamePinyin, generateHomophoneNames } from '../core/homophone.js'
import { getCharWuxing } from '../data/kangxiStrokes.js'
import { getCandidatesByWuxing } from '../data/nameChars.js'
import { solarToLunar, lunarToSolar, formatLunar } from '../data/lunarCalendar.js'
import ScoreRing from '../components/ScoreRing.vue'
import TipModal from '../components/TipModal.vue'
import OracleLoading from '../components/OracleLoading.vue'
import CustomSelect from '../components/CustomSelect.vue'
import QuotaModal from '../components/QuotaModal.vue'
import { isPaidUser } from '../core/quota.js'

const router = useRouter()
const isPC = ref(window.innerWidth >= 768)
function onResize() { isPC.value = window.innerWidth >= 768 }
onMounted(() => window.addEventListener('resize', onResize))
onUnmounted(() => window.removeEventListener('resize', onResize))

const form = reactive({
  fullName: '', surnameLen: 1, surnameLenText: '', gender: '',
  calendarType: 'solar',
  birthDate: '', birthTimeText: '',
  _year: null, _month: null, _day: null, _hour: null,
})

const showSurnameLen = ref(false)
const showGender = ref(false)
const showCalendarType = ref(false)
const showDate = ref(false)
const showTime = ref(false)
const showTip = ref(false)
const showQuotaModal = ref(false)
const loading = ref(false)
const showOracle = ref(false)
const result = ref(null)
const paid = ref(isPaidUser())

const currentYear = new Date().getFullYear()
const yearOptions = Array.from({ length: currentYear - 1940 + 1 }, (_, i) => ({ text: (currentYear - i) + '年', value: currentYear - i }))
const monthOptions = Array.from({ length: 12 }, (_, i) => ({ text: (i + 1) + '月', value: i + 1 }))
const dayOptions = computed(() => {
  const days = form._month && form._year ? new Date(form._year, form._month, 0).getDate() : 31
  return Array.from({ length: days }, (_, i) => ({ text: (i + 1) + '日', value: i + 1 }))
})
const timeOptions = [
  { text: '子时 (23:00-01:00)', value: 0 }, { text: '丑时 (01:00-03:00)', value: 1 },
  { text: '寅时 (03:00-05:00)', value: 2 }, { text: '卯时 (05:00-07:00)', value: 3 },
  { text: '辰时 (07:00-09:00)', value: 4 }, { text: '巳时 (09:00-11:00)', value: 5 },
  { text: '午时 (11:00-13:00)', value: 6 }, { text: '未时 (13:00-15:00)', value: 7 },
  { text: '申时 (15:00-17:00)', value: 8 }, { text: '酉时 (17:00-19:00)', value: 9 },
  { text: '戌时 (19:00-21:00)', value: 10 }, { text: '亥时 (21:00-23:00)', value: 11 },
]
const timeColumns = timeOptions.map(t => ({ text: t.text, value: t.value }))

function onDateConfirm({ selectedValues }) {
  form._year = parseInt(selectedValues[0]); form._month = parseInt(selectedValues[1]); form._day = parseInt(selectedValues[2])
  form.birthDate = `${selectedValues[0]}年${selectedValues[1]}月${selectedValues[2]}日`
  showDate.value = false
}

// 日期转换提示
const dateConversion = computed(() => {
  if (!form._year || !form._month || !form._day) return ''
  try {
    if (form.calendarType === 'solar') {
      const lunar = solarToLunar(form._year, form._month, form._day)
      return '农历：' + formatLunar(lunar)
    } else {
      const solar = lunarToSolar(form._year, form._month, form._day)
      return `新历：${solar.year}年${solar.month}月${solar.day}日`
    }
  } catch {
    return ''
  }
})

function getSolarDate() {
  if (form.calendarType === 'solar') {
    return { year: form._year, month: form._month, day: form._day }
  }
  return lunarToSolar(form._year, form._month, form._day)
}
function onTimeConfirm({ selectedValues }) {
  form._hour = selectedValues[0]
  const t = timeColumns.find(x => x.value === selectedValues[0])
  form.birthTimeText = t ? t.text : ''
  showTime.value = false
}

const verdict = computed(() => {
  if (!result.value) return ''
  const s = result.value.totalScore
  if (s >= 90) return '上上吉 — 天赐佳名，福泽深厚'
  if (s >= 80) return '上吉 — 好名好运，前途光明'
  if (s >= 70) return '中吉 — 名运尚可，稳中有进'
  if (s >= 60) return '中平 — 平平淡淡，可以优化'
  if (s >= 50) return '中下 — 有待改善，建议调整'
  return '下 — 建议更换，趋吉避凶'
})

const PLACEHOLDER_DETAILS = [
  '详细分析内容需要解锁后查看...',
  '此处包含专业命理分析结果...',
  '解锁后可查看完整解读与建议...',
]

const dimensions = computed(() => {
  if (!result.value) return []
  const r = result.value
  const full = [
    {
      key: 'wuxing', icon: '🔮', title: '五行契合', score: r.wuxingScore,
      desc: `八字五行：${Object.entries(r.bazi.wuxing).map(([k, v]) => k + v).join(' ')}`,
      details: [
        r.bazi.lack.length ? `五行缺${r.bazi.lack.join('、')}` : '五行齐全',
        `名字用字五行：${r.nameWuxing.join('、') || '未识别'}`,
        r.bazi.lack.length && r.nameWuxing.some(w => r.bazi.lack.includes(w))
          ? '✅ 名字有效补充了缺失五行' : r.bazi.lack.length ? '⚠️ 名字未能补充缺失五行' : '✅ 五行无缺，名字搭配和谐',
      ],
    },
    {
      key: 'wuge', icon: '📊', title: '三才五格', score: r.wugeScoreVal,
      desc: `三才配置：${r.wuge.sancaiDetail}（${r.wuge.sancai}）`,
      details: ['天格','人格','地格','总格','外格'].map(k =>
        `${k} ${r.wuge[k]?.value}画 — ${r.wuge[k]?.luck}（${r.wuge[k]?.desc}）`
      ),
    },
    {
      key: 'zodiac', icon: '🐲', title: '生肖宜忌', score: r.zodiacResult.score,
      desc: `生肖属${r.bazi.shengXiao}`,
      details: [
        r.zodiacResult.summary,
        ...r.zodiacResult.good.slice(0, 3),
        ...r.zodiacResult.bad.slice(0, 3),
      ].filter(Boolean),
    },
    {
      key: 'poem', icon: '📜', title: '诗词典故', score: r.poemResult.found ? 90 : 35,
      desc: r.poemResult.found ? `出自《${r.poemResult.poem.title}》` : '未找到诗词典故出处',
      details: r.poemResult.found ? [
        `${r.poemResult.poem.dynasty} · ${r.poemResult.poem.author}`,
        r.poemResult.poem.content.slice(0, 50) + (r.poemResult.poem.content.length > 50 ? '...' : ''),
      ] : ['此名字暂无经典诗词出处，不影响实际使用'],
    },
  ]
  if (paid.value) return full
  // 免费用户：保留标题、图标、分数、描述，details 替换为占位文本
  return full.map(dim => ({ ...dim, details: PLACEHOLDER_DETAILS }))
})

// 谐音数据：免费用户用占位假数据
const PLACEHOLDER_HOMO = {
  positives: [{ desc: '谐音分析详情需解锁后查看...' }],
  negatives: [{ desc: '负面谐音检测结果需解锁后查看...' }],
  combinations: [],
  suggestions: ['完整建议内容需解锁后查看...'],
  homoAlternatives: [
    { name: '王**', score: 88, pinyin: '***', reason: '解锁后查看', tags: ['解锁查看'] },
    { name: '王**', score: 85, pinyin: '***', reason: '解锁后查看', tags: ['解锁查看'] },
  ],
}

const homophoneData = computed(() => {
  if (!result.value) return { positives: [], negatives: [], combinations: [], suggestions: [], homoAlternatives: [] }
  if (paid.value) {
    return {
      positives: result.value.homophone.positives,
      negatives: result.value.homophone.negatives,
      combinations: result.value.homophone.combinations,
      suggestions: result.value.suggestions,
      homoAlternatives: result.value.homoAlternatives || [],
    }
  }
  return PLACEHOLDER_HOMO
})

// 改名建议：免费用户用脱敏假名
const alternativesData = computed(() => {
  if (!result.value) return []
  if (paid.value) return result.value.alternatives
  // 显示数量一致但名字脱敏
  return result.value.alternatives.map((alt, i) => ({
    name: alt.name.charAt(0) + '✱✱',
    score: alt.score,
    tags: ['解锁查看详情'],
  }))
})

let pendingResult = null

async function onSubmit() {
  if (form.fullName.length < 2 || form.fullName.length > 4) {
    showToast('姓名请输入2-4个字'); return
  }
  if (form._hour === null || form._hour === undefined) {
    showToast('请选择出生时辰'); return
  }

  loading.value = true
  showOracle.value = true

  try {
    const surname = form.fullName.slice(0, form.surnameLen)
    const givenName = form.fullName.slice(form.surnameLen)
    if (!givenName) { showToast('名字部分不能为空'); loading.value = false; showOracle.value = false; return }

    const solar = getSolarDate()
    const bazi = analyzeBazi(solar.year, solar.month, solar.day, form._hour)
    const wuge = calculateWuge(surname, givenName)
    const wugeScoreVal = wugeScore(wuge)
    const zodiacResult = analyzeZodiac(givenName, bazi.shengXiao)
    const poemResult = matchPoem(givenName)
    const homophone = analyzeHomophone(form.fullName)
    const suggestions = getHomophoneSuggestions(form.fullName, homophone)
    const pinyin = getNamePinyin(form.fullName)

    const nameChars = [...givenName]
    const nameWuxing = nameChars.map(c => getCharWuxing(c)).filter(Boolean)
    const wuxingScoreVal = nameWuxing.length > 0
      ? Math.round(nameWuxing.map(w => wuxingMatchScore(bazi.lack, w)).reduce((a, b) => a + b, 0) / nameWuxing.length)
      : 50

    const totalScore = calculateTotalScore({
      wuxing: wuxingScoreVal,
      wuge: wugeScoreVal,
      zodiac: zodiacResult.score,
      poem: poemResult.found ? 90 : 35,
      meaning: 70,
    })

    // 谐音影响总分
    const homoAdjust = homophone.score < 50 ? -5 : homophone.score > 80 ? 3 : 0
    const finalScore = Math.max(15, Math.min(100, totalScore + homoAdjust))

    // 生成替代名建议
    const alternatives = generateAlternatives(surname, bazi, form.gender)

    // 生成同音替代名，只保留高于当前姓名评分的
    const homoAlternatives = generateHomophoneNames(surname, givenName, bazi, getCharWuxing, calculateWuge, wugeScore)
      .filter(alt => alt.score > finalScore)

    pendingResult = {
      totalScore: finalScore, pinyin, bazi, wuge, wugeScoreVal, wuxingScore: wuxingScoreVal,
      zodiacResult, poemResult, homophone, suggestions, nameWuxing, alternatives, homoAlternatives,
    }
  } catch (e) {
    showOracle.value = false; loading.value = false
    showToast('测评失败，请检查输入'); console.error(e)
  }
}

function onOracleComplete() {
  showOracle.value = false; loading.value = false
  if (pendingResult) { result.value = pendingResult; pendingResult = null }
}

function generateAlternatives(surname, bazi, gender) {
  const targets = bazi.lack.length > 0 ? bazi.lack : ['木', '水']
  const genderKey = gender === '女' ? 'F' : 'M'
  const alts = []
  for (const wx of targets) {
    const chars = getCandidatesByWuxing(wx).filter(c => !c.gender || c.gender === 'N' || c.gender === genderKey)
    for (const c1 of chars.slice(0, 8)) {
      for (const c2 of chars.slice(0, 8)) {
        if (c1.char === c2.char) continue
        const name = surname + c1.char + c2.char
        const homo = analyzeHomophone(name)
        if (homo.negatives.length > 0) continue
        const wg = calculateWuge(surname, c1.char + c2.char)
        const ws = wugeScore(wg)
        if (ws < 60) continue
        const tags = [`补${wx}`, c1.meaning]
        if (homo.positives.length) tags.push('谐音佳')
        alts.push({ name, score: Math.min(95, ws + 10), tags })
        if (alts.length >= 6) return alts
      }
      if (alts.length >= 6) return alts
    }
  }
  return alts
}

function goDetail(alt) {
  sessionStorage.setItem('nameDetail', JSON.stringify({
    fullName: alt.name, score: alt.score, tags: alt.tags,
    bazi: result.value.bazi, wuxing: result.value.bazi.wuxing,
    wuxingLack: result.value.bazi.lack,
  }))
  router.push(`/detail/${encodeURIComponent(alt.name)}`)
}

function reset() { result.value = null }

function onRedeemed() {
  showQuotaModal.value = false
  paid.value = isPaidUser()
}
</script>

<style scoped>
.score-page { padding-bottom: 40px; }
.page-header { display: flex; align-items: center; gap: 16px; padding: 16px 0; }
.back-btn { cursor: pointer; color: var(--color-primary); font-size: 14px; display: none; }
.page-title { font-size: 20px; margin: 0; }
.form-card { margin-top: 12px; }
.form-actions { padding: 16px; }

.pc-form .form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; padding: 8px 0; }
.pc-form .form-group { display: flex; flex-direction: column; gap: 6px; }
.pc-form .form-group-wide { grid-column: 1 / -1; }
.pc-form .form-group label { font-size: 14px; font-weight: 500; color: var(--color-text); }
.pc-input { height: 42px; padding: 0 14px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-size: 14px; font-family: var(--font-body); color: var(--color-text); background: #fff; outline: none; transition: border-color 0.2s, box-shadow 0.2s; width: 100%; }
.pc-input:focus { border-color: var(--color-primary); box-shadow: 0 0 0 2px rgba(196,26,26,0.1); }
.pc-input::placeholder { color: #bbb; }
.date-selects { display: grid; grid-template-columns: 1.2fr 0.8fr 0.8fr; gap: 10px; }
.pc-form .form-actions { padding: 24px 0 8px; }
.submit-btn { display: block; width: 240px; margin: 0 auto; height: 44px; border: none; border-radius: var(--radius-sm); background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light)); color: #fff; font-size: 16px; font-family: var(--font-title); letter-spacing: 4px; cursor: pointer; transition: opacity 0.2s, transform 0.2s; }
.submit-btn:hover { opacity: 0.9; transform: translateY(-1px); }
.submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

/* 结果区域 */
.result-section { animation: fadeIn 0.5s ease; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

.total-score-card { text-align: center; padding: 32px 16px; margin-top: 12px; }
.result-name { font-size: 36px; letter-spacing: 8px; margin-bottom: 20px; }
.total-score-ring { margin-bottom: 12px; }
.score-verdict { font-family: var(--font-title); font-size: 16px; color: var(--color-gold); margin-bottom: 8px; letter-spacing: 2px; }
.score-pinyin { font-size: 13px; color: var(--color-text-secondary); }

.dimension-cards { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; }
.dim-card { padding: 20px; }
.dim-header { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
.dim-icon { font-size: 20px; }
.dim-title { font-size: 16px; font-weight: 600; color: var(--color-text); flex: 1; }
.dim-desc { font-size: 14px; color: var(--color-text-secondary); margin-bottom: 8px; }
.dim-details { border-top: 1px solid var(--color-border); padding-top: 10px; }
.dim-detail-item { font-size: 13px; color: var(--color-text-secondary); line-height: 1.8; padding-left: 8px; border-left: 2px solid var(--color-border); margin-bottom: 4px; }

.homophone-card { margin-top: 12px; padding: 20px; }
.homophone-card h3 { font-size: 16px; margin-bottom: 16px; display: flex; align-items: center; gap: 6px; }
.homo-score-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; font-size: 14px; color: var(--color-text-secondary); }
.homo-section { margin-bottom: 14px; }
.homo-good { color: var(--color-wood); font-size: 14px; margin-bottom: 6px; }
.homo-bad { color: var(--color-fire); font-size: 14px; margin-bottom: 6px; }
.homo-item { font-size: 13px; color: var(--color-text-secondary); line-height: 1.8; padding-left: 12px; }
.homo-suggestions { border-top: 1px solid var(--color-border); padding-top: 12px; margin-top: 8px; }
.homo-suggestions h4 { font-size: 14px; color: var(--color-gold); margin-bottom: 8px; }
.suggestion-item { font-size: 13px; color: var(--color-text-secondary); line-height: 1.8; }

.homo-alts { border-top: 1px solid var(--color-border); padding-top: 14px; margin-top: 12px; }
.homo-alts h4 { font-size: 15px; color: var(--color-primary); margin-bottom: 6px; }
.homo-alts-desc { font-size: 12px; color: var(--color-text-secondary); margin-bottom: 12px; }
.homo-alt-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
.homo-alt-item { padding: 12px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); cursor: pointer; transition: border-color 0.2s, box-shadow 0.2s; }
.homo-alt-item:hover { border-color: var(--color-primary); box-shadow: var(--shadow-card); }
.homo-alt-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
.homo-alt-name { font-family: var(--font-title); font-size: 18px; color: var(--color-primary); letter-spacing: 2px; }
.homo-alt-pinyin { font-size: 11px; color: var(--color-text-secondary); margin-bottom: 2px; }
.homo-alt-reason { font-size: 11px; color: var(--color-gold); margin-bottom: 6px; }
.homo-alt-tags { display: flex; flex-wrap: wrap; gap: 4px; }

.alternatives-card { margin-top: 12px; padding: 20px; }
.alternatives-card h3 { font-size: 16px; margin-bottom: 8px; display: flex; align-items: center; gap: 6px; }
.alt-desc { font-size: 13px; color: var(--color-text-secondary); margin-bottom: 16px; }
.alt-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
.alt-item { display: flex; align-items: center; gap: 8px; padding: 12px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); cursor: pointer; transition: border-color 0.2s, box-shadow 0.2s; flex-wrap: wrap; }
.alt-item:hover { border-color: var(--color-primary); box-shadow: var(--shadow-card); }
.alt-name { font-family: var(--font-title); font-size: 18px; color: var(--color-primary); letter-spacing: 2px; }
.alt-tags { display: flex; gap: 4px; flex-basis: 100%; margin-top: 4px; }

/* 赞赏横幅 */
.tip-banner {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  margin-bottom: 16px;
  background: linear-gradient(135deg, rgba(212,168,83,.1), rgba(196,26,26,.06));
  border: 1px solid rgba(212,168,83,.2);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.25s;
}

.tip-banner:hover {
  border-color: rgba(212,168,83,.4);
  background: linear-gradient(135deg, rgba(212,168,83,.15), rgba(196,26,26,.08));
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(212,168,83,.12);
}

.tip-banner:active { transform: scale(0.98); }

.tip-banner .tip-icon { font-size: 22px; flex-shrink: 0; }

.tip-banner .tip-text {
  flex: 1;
  font-size: 14px;
  color: var(--color-gold);
  font-weight: 500;
  letter-spacing: 1px;
}

.tip-banner .tip-arrow {
  font-size: 18px;
  color: var(--color-gold);
  opacity: 0.5;
  transition: opacity 0.2s, transform 0.2s;
  flex-shrink: 0;
}

.tip-banner:hover .tip-arrow { opacity: 1; transform: translateX(3px); }

/* 模糊效果 */
.blurred-content {
  filter: blur(5px);
  user-select: none;
  pointer-events: none;
  position: relative;
}

/* 解锁横幅 */
.unlock-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  margin-top: 16px;
  cursor: pointer;
  transition: all 0.25s;
  border: 1px solid rgba(212,168,83,.25);
  background: linear-gradient(135deg, rgba(212,168,83,.08), rgba(196,26,26,.04));
}

.unlock-banner:hover {
  border-color: rgba(212,168,83,.5);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(212,168,83,.12);
}

.unlock-banner:active { transform: scale(0.98); }

.unlock-banner-icon { font-size: 28px; flex-shrink: 0; }

.unlock-banner-text { flex: 1; }

.unlock-banner-text h3 {
  font-size: 15px;
  color: var(--color-primary);
  margin-bottom: 4px;
}

.unlock-banner-text p {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.unlock-banner-arrow {
  font-size: 20px;
  color: var(--color-gold);
  opacity: 0.5;
  transition: opacity 0.2s, transform 0.2s;
  flex-shrink: 0;
}

.unlock-banner:hover .unlock-banner-arrow { opacity: 1; transform: translateX(3px); }

@media (min-width: 768px) {
  .back-btn { display: inline; }
  .page-header { padding: 24px 0; }
  .page-title { font-size: 24px; }
  .form-card { padding: 32px; }
  .dimension-cards { display: grid; grid-template-columns: repeat(2, 1fr); }
  .alt-grid { grid-template-columns: repeat(3, 1fr); }
}

/* 历法切换 */
.calendar-type-switch {
  display: flex;
  gap: 16px;
  margin-bottom: 8px;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--color-text);
  cursor: pointer;
}

.radio-label input[type="radio"] {
  accent-color: var(--color-primary);
}

.date-conversion {
  font-size: 12px;
  color: var(--color-gold);
  margin-top: 6px;
}
</style>
