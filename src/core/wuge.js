/**
 * 五格计算模块
 */
import { getStrokes } from '../data/kangxiStrokes.js'
import { getShuliLuck, getSancaiLuck, numToWuxing } from '../data/wugeTable.js'

/**
 * 计算姓名五格
 * @param {string} surname - 姓氏（1-2字）
 * @param {string} givenName - 名字（1-2字）
 * @returns {{ tianGe, renGe, diGe, zongGe, waiGe, sancai }}
 */
export function calculateWuge(surname, givenName) {
  const surnameStrokes = [...surname].map(c => getStrokes(c) || 10)
  const nameStrokes = [...givenName].map(c => getStrokes(c) || 10)

  const s1 = surnameStrokes[0] || 0
  const s2 = surnameStrokes[1] || 0
  const n1 = nameStrokes[0] || 0
  const n2 = nameStrokes[1] || 0

  const isSingleSurname = surname.length === 1
  const isSingleName = givenName.length === 1

  let tianGe, renGe, diGe, zongGe, waiGe

  if (isSingleSurname && isSingleName) {
    // 单姓单名
    tianGe = s1 + 1
    renGe = s1 + n1
    diGe = n1 + 1
    zongGe = s1 + n1
    waiGe = 2
  } else if (isSingleSurname && !isSingleName) {
    // 单姓双名
    tianGe = s1 + 1
    renGe = s1 + n1
    diGe = n1 + n2
    zongGe = s1 + n1 + n2
    waiGe = s1 + n2 // 简化计算
  } else if (!isSingleSurname && isSingleName) {
    // 复姓单名
    tianGe = s1 + s2
    renGe = s2 + n1
    diGe = n1 + 1
    zongGe = s1 + s2 + n1
    waiGe = s1 + 1
  } else {
    // 复姓双名
    tianGe = s1 + s2
    renGe = s2 + n1
    diGe = n1 + n2
    zongGe = s1 + s2 + n1 + n2
    waiGe = s1 + n2
  }

  // 确保数值有效
  tianGe = Math.max(1, tianGe)
  renGe = Math.max(1, renGe)
  diGe = Math.max(1, diGe)
  zongGe = Math.max(1, zongGe)
  waiGe = Math.max(1, waiGe)

  // 查询吉凶
  const tianInfo = getShuliLuck(tianGe)
  const renInfo = getShuliLuck(renGe)
  const diInfo = getShuliLuck(diGe)
  const zongInfo = getShuliLuck(zongGe)
  const waiInfo = getShuliLuck(waiGe)

  // 三才配置
  const tianWx = numToWuxing(tianGe)
  const renWx = numToWuxing(renGe)
  const diWx = numToWuxing(diGe)
  const sancai = getSancaiLuck(tianWx, renWx, diWx)

  return {
    '天格': { value: tianGe, luck: tianInfo.luck, desc: tianInfo.desc },
    '人格': { value: renGe, luck: renInfo.luck, desc: renInfo.desc },
    '地格': { value: diGe, luck: diInfo.luck, desc: diInfo.desc },
    '总格': { value: zongGe, luck: zongInfo.luck, desc: zongInfo.desc },
    '外格': { value: waiGe, luck: waiInfo.luck, desc: waiInfo.desc },
    sancai,
    sancaiDetail: `${tianWx}-${renWx}-${diWx}`,
  }
}

/**
 * 计算五格得分 (0-100)
 */
export function wugeScore(wuge) {
  let score = 0
  const luckScore = { '吉': 20, '半吉': 10, '凶': 0 }

  for (const key of ['天格', '人格', '地格', '总格', '外格']) {
    score += luckScore[wuge[key].luck] || 0
  }

  // 三才配置额外加分
  if (wuge.sancai === '吉') score += 15
  else if (wuge.sancai === '半吉') score += 8

  // 人格和总格权重更高
  if (wuge['人格'].luck === '吉') score += 5
  if (wuge['总格'].luck === '吉') score += 5

  return Math.min(100, Math.round(score * 100 / 125))
}
