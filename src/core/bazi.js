/**
 * 八字推算模块
 */
import {
  TIAN_GAN, DI_ZHI, GAN_WUXING, ZHI_WUXING, ZHI_CANG_GAN,
  solarToLunar, yearGanZhi, getShengXiao
} from '../data/lunarCalendar.js'

// 月柱天干对照表：根据年干推算月干
// 甲己之年丙作首，乙庚之岁戊为头，丙辛必定寻庚起，丁壬壬位顺行流，戊癸之年何方觅，甲寅之上好追求
const MONTH_GAN_BASE = { 0: 2, 1: 4, 2: 6, 3: 8, 4: 0, 5: 2, 6: 4, 7: 6, 8: 8, 9: 0 }

// 日柱计算基准：1900年1月1日为甲戌日 (干=0, 支=10 -> 序号=10)
const DAY_GAN_ZHI_BASE = 10 // 1900-01-01 的干支序号

// 时柱天干对照表：根据日干推算时干
// 甲己还加甲，乙庚丙作初，丙辛从戊起，丁壬庚子居，戊癸何方发，壬子是真途
const HOUR_GAN_BASE = { 0: 0, 1: 2, 2: 4, 3: 6, 4: 8, 5: 0, 6: 2, 7: 4, 8: 6, 9: 8 }

/**
 * 计算月柱
 * @param {number} yearGanIdx - 年干索引 (0-9)
 * @param {number} month - 农历月 (1-12)
 */
function getMonthGanZhi(yearGanIdx, month) {
  // 月支固定：正月寅，二月卯...
  const zhiIdx = (month + 1) % 12
  // 月干根据年干推算
  const baseGan = MONTH_GAN_BASE[yearGanIdx]
  const ganIdx = (baseGan + month - 1) % 10
  return TIAN_GAN[ganIdx] + DI_ZHI[zhiIdx]
}

/**
 * 计算日柱
 * @param {number} year - 公历年
 * @param {number} month - 公历月 (1-12)
 * @param {number} day - 公历日
 */
function getDayGanZhi(year, month, day) {
  const date = new Date(year, month - 1, day)
  const base = new Date(1900, 0, 1)
  const diffDays = Math.floor((date - base) / 86400000)
  const idx = (DAY_GAN_ZHI_BASE + diffDays) % 60
  const ganIdx = idx % 10
  const zhiIdx = idx % 12
  return { gz: TIAN_GAN[ganIdx] + DI_ZHI[zhiIdx], ganIdx }
}

/**
 * 计算时柱
 * @param {number} dayGanIdx - 日干索引 (0-9)
 * @param {number} hour - 时辰索引 (0=子时, 1=丑时, ..., 11=亥时)
 */
function getHourGanZhi(dayGanIdx, hour) {
  const zhiIdx = hour
  const baseGan = HOUR_GAN_BASE[dayGanIdx]
  const ganIdx = (baseGan + hour) % 10
  return TIAN_GAN[ganIdx] + DI_ZHI[zhiIdx]
}

/**
 * 统计八字中的五行分布
 */
function countWuxing(pillars) {
  const count = { '金': 0, '木': 0, '水': 0, '火': 0, '土': 0 }

  for (const pillar of pillars) {
    const gan = pillar[0]
    const zhi = pillar[1]

    // 天干五行
    if (GAN_WUXING[gan]) count[GAN_WUXING[gan]]++
    // 地支五行
    if (ZHI_WUXING[zhi]) count[ZHI_WUXING[zhi]]++
    // 地支藏干五行
    const cangGan = ZHI_CANG_GAN[zhi] || []
    for (const cg of cangGan) {
      if (GAN_WUXING[cg]) count[GAN_WUXING[cg]] += 0.5
    }
  }

  return count
}

/**
 * 分析八字
 * @param {number} year - 公历年
 * @param {number} month - 公历月 (1-12)
 * @param {number} day - 公历日
 * @param {number} hour - 时辰索引 (0=子时, ..., 11=亥时)
 * @returns {{ pillars, wuxing, lack, shengXiao, yearGZ, monthGZ, dayGZ, hourGZ }}
 */
export function analyzeBazi(year, month, day, hour) {
  // 公历转农历
  const lunar = solarToLunar(year, month, day)

  // 年柱
  const yearGZ = yearGanZhi(year)
  const yearGanIdx = (year - 4) % 10

  // 月柱
  const monthGZ = getMonthGanZhi(yearGanIdx, lunar.month)

  // 日柱
  const { gz: dayGZ, ganIdx: dayGanIdx } = getDayGanZhi(year, month, day)

  // 时柱
  const hourGZ = getHourGanZhi(dayGanIdx, hour)

  const pillars = [yearGZ, monthGZ, dayGZ, hourGZ]

  // 五行统计
  const wuxing = countWuxing(pillars)

  // 五行缺失（计数 < 1 视为缺）
  const lack = Object.entries(wuxing)
    .filter(([, v]) => v < 1)
    .map(([k]) => k)

  // 生肖
  const shengXiao = getShengXiao(year)

  return {
    pillars,
    wuxing,
    lack,
    shengXiao,
    yearGZ,
    monthGZ,
    dayGZ,
    hourGZ,
  }
}
