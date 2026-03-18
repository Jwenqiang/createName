/**
 * 生肖宜忌模块
 */
import { ZODIAC_RULES } from '../data/zodiacRules.js'

/**
 * 分析名字对于某生肖的宜忌
 * @param {string} givenName - 名字
 * @param {string} animal - 生肖
 * @returns {{ animal, good: string[], bad: string[], score: number, summary: string }}
 */
export function analyzeZodiac(givenName, animal) {
  const rules = ZODIAC_RULES[animal]
  if (!rules) {
    return { animal, good: [], bad: [], score: 60, summary: '未知生肖' }
  }

  const chars = [...givenName]
  const good = []
  const bad = []

  for (const char of chars) {
    for (const radical of rules.good) {
      if (char.includes(radical) || radical.length === 1) {
        // 简化匹配：检查字是否在宜用偏旁相关字中
        good.push(`"${char}" 含宜用元素`)
        break
      }
    }
    for (const radical of rules.bad) {
      if (char.includes(radical) || radical.length === 1) {
        bad.push(`"${char}" 含忌用元素`)
        break
      }
    }
  }

  // 去重
  const uniqueGood = [...new Set(good)]
  const uniqueBad = [...new Set(bad)]

  // 评分
  let score = 70
  score += uniqueGood.length * 10
  score -= uniqueBad.length * 15
  score = Math.max(20, Math.min(100, score))

  // 总结
  let summary = ''
  if (uniqueBad.length === 0 && uniqueGood.length > 0) {
    summary = `此名字与属${animal}非常契合，${rules.goodDesc}`
  } else if (uniqueBad.length === 0) {
    summary = `此名字与属${animal}无明显冲突`
  } else if (uniqueGood.length > uniqueBad.length) {
    summary = `此名字与属${animal}整体较好，但有少许忌用元素`
  } else {
    summary = `此名字与属${animal}有一定冲突，建议斟酌。${rules.badDesc}`
  }

  return { animal, good: uniqueGood, bad: uniqueBad, score, summary }
}

/**
 * 生肖宜忌得分 (0-100)
 */
export function zodiacScore(givenName, animal) {
  return analyzeZodiac(givenName, animal).score
}
