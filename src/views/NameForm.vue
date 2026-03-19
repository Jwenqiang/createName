<template>
  <div class="form-page container">
    <div class="page-header">
      <span class="back-btn" @click="$router.back()">← 返回</span>
      <h2 class="page-title">{{ sceneTitle }}</h2>
    </div>

    <div class="form-card card">
      <!-- 新生儿 / 成人改名 -->
      <template v-if="scene === 'baby' || scene === 'adult'">
        <!-- PC 端表单 -->
        <form v-if="isPC" class="pc-form" @submit.prevent="onSubmit">
          <div class="form-grid">
            <div class="form-group">
              <label>姓氏</label>
              <input v-model="form.surname" type="text" placeholder="请输入姓氏" required class="pc-input" />
            </div>
            <div class="form-group">
              <label>性别</label>
              <CustomSelect v-model="form.gender" :options="[{text:'男',value:'男'},{text:'女',value:'女'}]" placeholder="请选择性别" />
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
            <div class="form-group">
              <label>名字字数</label>
              <CustomSelect v-model="form.nameLength" :options="[{text:'单字名',value:'单字名'},{text:'双字名',value:'双字名'},{text:'都可以',value:'都可以'}]" placeholder="请选择" />
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="submit-btn" :disabled="loading">
              {{ loading ? '推演中...' : '开始取名' }}
            </button>
          </div>
        </form>

        <!-- 移动端表单 -->
        <van-form v-else @submit="onSubmit">
          <van-cell-group inset>
            <van-field v-model="form.surname" label="姓氏" placeholder="请输入姓氏" :rules="[{ required: true, message: '请输入姓氏' }]" />

            <van-field v-model="form.gender" is-link readonly label="性别" :placeholder="form.gender || '请选择'" @click="showGender = true" />
            <van-popup v-model:show="showGender" position="bottom" round>
              <van-picker :columns="genderColumns" @confirm="({selectedValues}) => { form.gender = selectedValues[0]; showGender = false }" @cancel="showGender = false" />
            </van-popup>

            <van-field v-model="form.calendarType" is-link readonly label="历法" :placeholder="form.calendarType === 'lunar' ? '农历' : '新历'" @click="showCalendarType = true" />
            <van-popup v-model:show="showCalendarType" position="bottom" round>
              <van-picker :columns="calendarTypeColumns" @confirm="({selectedValues}) => { form.calendarType = selectedValues[0]; showCalendarType = false }" @cancel="showCalendarType = false" />
            </van-popup>

            <van-field v-model="form.birthDate" is-link readonly label="出生日期" :placeholder="form.birthDate || '请选择'" @click="showDate = true" />
            <van-popup v-model:show="showDate" position="bottom" round>
              <van-date-picker @confirm="onDateConfirm" @cancel="showDate = false" :min-date="new Date(1940, 0, 1)" :max-date="new Date()" />
            </van-popup>
            <van-field v-if="dateConversion" :model-value="dateConversion" label="对应日期" readonly />

            <van-field v-model="form.birthTime" is-link readonly label="出生时辰" :placeholder="form.birthTime || '请选择'" @click="showTime = true" />
            <van-popup v-model:show="showTime" position="bottom" round>
              <van-picker :columns="timeColumns" @confirm="onTimeConfirm" @cancel="showTime = false" />
            </van-popup>

            <van-field v-model="form.nameLength" is-link readonly label="名字字数" :placeholder="form.nameLength || '请选择'" @click="showLength = true" />
            <van-popup v-model:show="showLength" position="bottom" round>
              <van-picker :columns="nameLengthColumns" @confirm="({selectedValues}) => { form.nameLength = selectedValues[0]; showLength = false }" @cancel="showLength = false" />
            </van-popup>
          </van-cell-group>

          <div class="form-actions">
            <van-button type="primary" block native-type="submit" :loading="loading">开始取名</van-button>
          </div>
        </van-form>
      </template>

      <!-- 公司/店铺 -->
      <template v-else-if="scene === 'company'">
        <form v-if="isPC" class="pc-form" @submit.prevent="onSubmit">
          <div class="form-grid">
            <div class="form-group">
              <label>行业</label>
              <input v-model="form.industry" type="text" placeholder="如：餐饮、科技、教育" required class="pc-input" />
            </div>
            <div class="form-group">
              <label>风格</label>
              <CustomSelect v-model="form.style" :options="companyStyleColumns" placeholder="请选择风格" />
            </div>
            <div class="form-group">
              <label>字数</label>
              <CustomSelect v-model="form.nameLength" :options="companyLengthColumns" placeholder="请选择" />
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="submit-btn" :disabled="loading">
              {{ loading ? '推演中...' : '开始起名' }}
            </button>
          </div>
        </form>

        <van-form v-else @submit="onSubmit">
          <van-cell-group inset>
            <van-field v-model="form.industry" label="行业" placeholder="如：餐饮、科技、教育" :rules="[{ required: true, message: '请输入行业' }]" />
            <van-field v-model="form.style" is-link readonly label="风格" :placeholder="form.style || '请选择'" @click="showStyle = true" />
            <van-popup v-model:show="showStyle" position="bottom" round>
              <van-picker :columns="companyStyleColumns" @confirm="({selectedValues}) => { form.style = selectedValues[0]; showStyle = false }" @cancel="showStyle = false" />
            </van-popup>
            <van-field v-model="form.nameLength" is-link readonly label="字数" :placeholder="form.nameLength || '请选择'" @click="showLength = true" />
            <van-popup v-model:show="showLength" position="bottom" round>
              <van-picker :columns="companyLengthColumns" @confirm="({selectedValues}) => { form.nameLength = selectedValues[0]; showLength = false }" @cancel="showLength = false" />
            </van-popup>
          </van-cell-group>
          <div class="form-actions">
            <van-button type="primary" block native-type="submit" :loading="loading">开始起名</van-button>
          </div>
        </van-form>
      </template>

      <!-- 网名/笔名 -->
      <template v-else-if="scene === 'nickname'">
        <form v-if="isPC" class="pc-form" @submit.prevent="onSubmit">
          <div class="form-grid">
            <div class="form-group">
              <label>风格</label>
              <CustomSelect v-model="form.style" :options="nicknameStyleColumns" placeholder="请选择风格" />
            </div>
            <div class="form-group">
              <label>用途</label>
              <input v-model="form.usage" type="text" placeholder="如：微信昵称、小说笔名" class="pc-input" />
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="submit-btn" :disabled="loading">
              {{ loading ? '推演中...' : '开始起名' }}
            </button>
          </div>
        </form>

        <van-form v-else @submit="onSubmit">
          <van-cell-group inset>
            <van-field v-model="form.style" is-link readonly label="风格" :placeholder="form.style || '请选择'" @click="showStyle = true" />
            <van-popup v-model:show="showStyle" position="bottom" round>
              <van-picker :columns="nicknameStyleColumns" @confirm="({selectedValues}) => { form.style = selectedValues[0]; showStyle = false }" @cancel="showStyle = false" />
            </van-popup>
            <van-field v-model="form.usage" label="用途" placeholder="如：微信昵称、小说笔名" />
          </van-cell-group>
          <div class="form-actions">
            <van-button type="primary" block native-type="submit" :loading="loading">开始起名</van-button>
          </div>
        </van-form>
      </template>
    </div>

    <!-- 八字预览 -->
    <div v-if="(scene === 'baby' || scene === 'adult') && baziPreview" class="bazi-preview card">
      <h3>八字预览</h3>
      <div class="bazi-row">
        <div v-for="(pillar, i) in baziPreview.pillars" :key="i" class="bazi-pillar">
          <span class="pillar-label">{{ ['年柱','月柱','日柱','时柱'][i] }}</span>
          <span class="pillar-value">{{ pillar }}</span>
        </div>
      </div>
      <div class="wuxing-summary">
        <span v-for="(count, wx) in baziPreview.wuxing" :key="wx" class="wx-badge" :class="'wx-' + wx">
          {{ wx }} {{ count }}
        </span>
      </div>
      <p v-if="baziPreview.lack.length" class="lack-tip">
        五行缺：<span class="text-gold">{{ baziPreview.lack.join('、') }}</span>
      </p>
    </div>
    <OracleLoading :show="showOracle" @complete="onOracleComplete" />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { analyzeBazi } from '../core/bazi.js'
import { generateNames } from '../core/generator.js'
import { solarToLunar, lunarToSolar, formatLunar } from '../data/lunarCalendar.js'
import OracleLoading from '../components/OracleLoading.vue'
import CustomSelect from '../components/CustomSelect.vue'

const props = defineProps({ scene: String })
const router = useRouter()

// 响应式检测 PC/移动端
const isPC = ref(window.innerWidth >= 768)
function onResize() { isPC.value = window.innerWidth >= 768 }
onMounted(() => window.addEventListener('resize', onResize))
onUnmounted(() => window.removeEventListener('resize', onResize))

const sceneTitle = computed(() => ({
  baby: '新生儿取名',
  adult: '成人改名',
  company: '公司/店铺起名',
  nickname: '网名/笔名',
}[props.scene] || '取名'))

const form = reactive({
  surname: '',
  gender: '',
  calendarType: 'solar',
  birthDate: '',
  birthTime: '',
  nameLength: '',
  industry: '',
  style: '',
  usage: '',
  _year: null,
  _month: null,
  _day: null,
  _hour: null,
})

const showGender = ref(false)
const showCalendarType = ref(false)
const showDate = ref(false)
const showTime = ref(false)
const showLength = ref(false)
const showStyle = ref(false)
const loading = ref(false)
const showOracle = ref(false)
let pendingResults = null

// 今天日期字符串
const todayStr = new Date().toISOString().split('T')[0]
const currentYear = new Date().getFullYear()

// 年/月/日下拉选项
const yearOptions = Array.from({ length: currentYear - 1940 + 1 }, (_, i) => {
  const y = currentYear - i
  return { text: y + '年', value: y }
})
const monthOptions = Array.from({ length: 12 }, (_, i) => ({
  text: (i + 1) + '月', value: i + 1
}))
const dayOptions = computed(() => {
  const days = form._month && form._year
    ? new Date(form._year, form._month, 0).getDate()
    : 31
  return Array.from({ length: days }, (_, i) => ({
    text: (i + 1) + '日', value: i + 1
  }))
})

// PC 端日期值
const pcDateValue = computed(() => {
  if (form._year && form._month && form._day) {
    return `${form._year}-${String(form._month).padStart(2,'0')}-${String(form._day).padStart(2,'0')}`
  }
  return ''
})

function onPCDateChange(e) {
  const val = e.target.value
  if (val) {
    const [y, m, d] = val.split('-').map(Number)
    form._year = y
    form._month = m
    form._day = d
    form.birthDate = `${y}年${m}月${d}日`
  }
}

// 时辰选项（PC select 和移动端 Picker 共用数据）
const timeOptions = [
  { text: '子时 (23:00-01:00)', value: 0 },
  { text: '丑时 (01:00-03:00)', value: 1 },
  { text: '寅时 (03:00-05:00)', value: 2 },
  { text: '卯时 (05:00-07:00)', value: 3 },
  { text: '辰时 (07:00-09:00)', value: 4 },
  { text: '巳时 (09:00-11:00)', value: 5 },
  { text: '午时 (11:00-13:00)', value: 6 },
  { text: '未时 (13:00-15:00)', value: 7 },
  { text: '申时 (15:00-17:00)', value: 8 },
  { text: '酉时 (17:00-19:00)', value: 9 },
  { text: '戌时 (19:00-21:00)', value: 10 },
  { text: '亥时 (21:00-23:00)', value: 11 },
]

// Vant Picker columns
const genderColumns = [{ text: '男', value: '男' }, { text: '女', value: '女' }]
const calendarTypeColumns = [{ text: '新历', value: 'solar' }, { text: '农历', value: 'lunar' }]
const nameLengthColumns = [{ text: '单字名', value: '单字名' }, { text: '双字名', value: '双字名' }, { text: '都可以', value: '都可以' }]
const companyStyleColumns = [{ text: '大气稳重', value: '大气稳重' }, { text: '文艺清新', value: '文艺清新' }, { text: '时尚潮流', value: '时尚潮流' }, { text: '传统古典', value: '传统古典' }]
const companyLengthColumns = [{ text: '两个字', value: '两个字' }, { text: '三个字', value: '三个字' }, { text: '四个字', value: '四个字' }, { text: '都可以', value: '都可以' }]
const nicknameStyleColumns = [{ text: '古风诗意', value: '古风诗意' }, { text: '简约文艺', value: '简约文艺' }, { text: '霸气侧漏', value: '霸气侧漏' }, { text: '可爱萌系', value: '可爱萌系' }, { text: '随机惊喜', value: '随机惊喜' }]
const timeColumns = timeOptions.map(t => ({ text: t.text, value: t.value }))

function onDateConfirm({ selectedValues }) {
  form._year = parseInt(selectedValues[0])
  form._month = parseInt(selectedValues[1])
  form._day = parseInt(selectedValues[2])
  form.birthDate = `${selectedValues[0]}年${selectedValues[1]}月${selectedValues[2]}日`
  showDate.value = false
}

// 日期转换提示：新历显示农历，农历显示新历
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

// 获取实际公历日期（传给 bazi 的始终是公历）
function getSolarDate() {
  if (form.calendarType === 'solar') {
    return { year: form._year, month: form._month, day: form._day }
  }
  return lunarToSolar(form._year, form._month, form._day)
}

function onTimeConfirm({ selectedValues }) {
  const hourValue = selectedValues[0]
  form._hour = hourValue
  const timeItem = timeColumns.find(t => t.value === hourValue)
  form.birthTime = timeItem ? timeItem.text : ''
  showTime.value = false
}

const baziPreview = computed(() => {
  if (!form._year || !form._month || !form._day || form._hour === null || form._hour === undefined) return null
  try {
    const solar = getSolarDate()
    return analyzeBazi(solar.year, solar.month, solar.day, form._hour)
  } catch {
    return null
  }
})

async function onSubmit() {
  loading.value = true
  showOracle.value = true
  try {
    const solar = getSolarDate()
    const results = generateNames({
      scene: props.scene,
      surname: form.surname,
      gender: form.gender,
      year: solar.year,
      month: solar.month,
      day: solar.day,
      hour: form._hour,
      nameLength: form.nameLength,
      industry: form.industry,
      style: form.style,
      usage: form.usage,
    })
    pendingResults = results
  } catch (e) {
    showOracle.value = false
    loading.value = false
    showToast('取名失败，请检查输入信息')
    console.error(e)
  }
}

function onOracleComplete() {
  showOracle.value = false
  loading.value = false
  if (pendingResults) {
    sessionStorage.setItem('nameResults', JSON.stringify(pendingResults))
    pendingResults = null
    router.push('/result')
  }
}
</script>

<style scoped>
.form-page {
  padding-bottom: 40px;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
}

.back-btn {
  cursor: pointer;
  color: var(--color-primary);
  font-size: 14px;
  display: none;
}

.page-title {
  font-size: 20px;
  margin: 0;
}

.form-card {
  margin-top: 12px;
}

.form-actions {
  padding: 16px;
}

/* ===== PC 端表单样式 ===== */
.pc-form .form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  padding: 8px 0;
}

.pc-form .form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.pc-form .form-group-wide {
  grid-column: 1 / -1;
}

.pc-form .form-group label {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
}

.pc-input {
  height: 42px;
  padding: 0 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-family: var(--font-body);
  color: var(--color-text);
  background: #fff;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  width: 100%;
}

.pc-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px rgba(196, 26, 26, 0.1);
}

.pc-input::placeholder {
  color: #bbb;
}

.date-selects {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr 0.8fr;
  gap: 10px;
}

.pc-form .form-actions {
  padding: 24px 0 8px;
}

.submit-btn {
  display: block;
  width: 240px;
  margin: 0 auto;
  height: 44px;
  border: none;
  border-radius: var(--radius-sm);
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: #fff;
  font-size: 16px;
  font-family: var(--font-title);
  letter-spacing: 4px;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.2s;
}

.submit-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.submit-btn:active {
  transform: translateY(0);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* ===== 八字预览 ===== */
.bazi-preview {
  margin-top: 12px;
}

.bazi-preview h3 {
  font-size: 16px;
  margin-bottom: 12px;
  text-align: center;
}

.bazi-row {
  display: flex;
  justify-content: space-around;
  margin-bottom: 16px;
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

.wuxing-summary {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 8px;
}

.wx-badge {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 13px;
  color: #fff;
}

.wx-金 { background: var(--color-metal); color: #333; }
.wx-木 { background: var(--color-wood); }
.wx-水 { background: var(--color-water); }
.wx-火 { background: var(--color-fire); }
.wx-土 { background: var(--color-earth); }

.lack-tip {
  text-align: center;
  font-size: 14px;
  margin-top: 8px;
}

/* ===== PC 端适配 ===== */
@media (min-width: 768px) {
  .back-btn {
    display: inline;
  }

  .page-header {
    padding: 24px 0;
  }

  .page-title {
    font-size: 24px;
  }

  .form-card {
    padding: 32px;
  }

  .bazi-preview {
    max-width: 600px;
    margin: 16px auto 0;
  }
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
