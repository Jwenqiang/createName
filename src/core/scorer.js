/**
 * 综合打分模块
 * 权重：五行契合度 30% + 五格吉凶 25% + 生肖宜忌 15% + 诗词出处 15% + 字义寓意 15%
 */

/**
 * 综合打分
 * @param {object} scores - { wuxing, wuge, zodiac, poem, meaning }
 * @returns {number} 0-100
 */
export function calculateTotalScore(scores) {
  const weights = {
    wuxing: 0.30,
    wuge: 0.25,
    zodiac: 0.15,
    poem: 0.15,
    meaning: 0.15,
  }

  let total = 0
  for (const [key, weight] of Object.entries(weights)) {
    total += (scores[key] || 50) * weight
  }

  return Math.round(Math.max(20, Math.min(100, total)))
}

/**
 * 五行契合度评分
 * @param {string[]} lack - 缺失的五行
 * @param {string} charWuxing - 字的五行属性
 * @returns {number} 0-100
 */
export function wuxingMatchScore(lack, charWuxing) {
  if (!lack || lack.length === 0) return 70
  if (lack.includes(charWuxing)) return 95
  return 50
}

/**
 * 字义寓意评分（基于候选字库中的标注）
 * 有明确寓意的字得分高
 */
export function meaningScore(hasMeaning) {
  return hasMeaning ? 85 : 60
}
