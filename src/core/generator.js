/**
 * 取名生成器 - 核心调度模块
 */
import { analyzeBazi } from './bazi.js'
import { calculateWuge, wugeScore } from './wuge.js'
import { analyzeZodiac, zodiacScore } from './zodiac.js'
import { matchPoem, poemScore } from './poem.js'
import { calculateTotalScore, wuxingMatchScore, meaningScore } from './scorer.js'
import { getCandidatesByWuxing, getAllCandidates } from '../data/nameChars.js'
import { getCharWuxing } from '../data/kangxiStrokes.js'
import { getAllNameWords } from '../data/poems.js'

// Fisher-Yates 洗牌
function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * 生成名字推荐列表
 * @param {object} params - { scene, surname, gender, year, month, day, hour, nameLength, industry, style, usage }
 * @returns {Array} 推荐名字列表
 */
export function generateNames(params) {
  const { scene, surname, gender, year, month, day, hour, nameLength } = params

  // 新生儿/成人改名场景
  if (scene === 'baby' || scene === 'adult') {
    return generateBabyNames({ surname, gender, year, month, day, hour, nameLength })
  }

  // 公司/店铺场景
  if (scene === 'company') {
    return generateCompanyNames(params)
  }

  // 网名/笔名场景
  if (scene === 'nickname') {
    return generateNicknames(params)
  }

  return []
}

/**
 * 新生儿/成人改名生成
 */
function generateBabyNames({ surname, gender, year, month, day, hour, nameLength }) {
  // 分析八字
  const baziResult = analyzeBazi(year, month, day, hour)
  const { lack, wuxing, shengXiao } = baziResult

  // 性别过滤：匹配对应性别或中性字
  const genderKey = gender === '女' ? 'F' : 'M'
  const filterByGender = (list) => list.filter(c => !c.gender || c.gender === 'N' || c.gender === genderKey)

  // 候选字池
  let candidates = []

  // 优先从缺失五行中选字
  if (lack.length > 0) {
    for (const wx of lack) {
      candidates.push(...filterByGender(getCandidatesByWuxing(wx)))
    }
  }

  // 补充其他五行的字
  if (candidates.length < 50) {
    candidates.push(...filterByGender(getAllCandidates()))
  }

  // 去重后打乱顺序
  candidates = shuffle([...new Map(candidates.map(c => [c.char, c])).values()])

  // 生成名字组合
  const results = []
  const targetLength = nameLength === '单字名' ? 1 : nameLength === '双字名' ? 2 : 0

  if (targetLength === 1 || targetLength === 0) {
    // 单字名
    for (const c of candidates.slice(0, 100)) {
      const givenName = c.char
      const fullName = surname + givenName

      const score = evaluateName({
        surname,
        givenName,
        fullName,
        baziResult,
        charInfo: [c],
      })

      if (score.total >= 60) {
        results.push(score)
      }
    }
  }

  if (targetLength === 2 || targetLength === 0) {
    // 双字名
    // 先尝试诗词组合（打乱顺序）
    const poemWords = shuffle(getAllNameWords())
    for (const word of poemWords.slice(0, 50)) {
      if (word.length === 2) {
        const givenName = word
        const fullName = surname + givenName
        const c1 = candidates.find(c => c.char === word[0])
        const c2 = candidates.find(c => c.char === word[1])

        const score = evaluateName({
          surname,
          givenName,
          fullName,
          baziResult,
          charInfo: [c1, c2].filter(Boolean),
        })

        if (score.total >= 65) {
          results.push(score)
        }
      }
    }

    // 再随机组合
    for (let i = 0; i < Math.min(50, candidates.length); i++) {
      for (let j = 0; j < Math.min(50, candidates.length); j++) {
        if (i === j) continue

        const c1 = candidates[i]
        const c2 = candidates[j]
        const givenName = c1.char + c2.char
        const fullName = surname + givenName

        const score = evaluateName({
          surname,
          givenName,
          fullName,
          baziResult,
          charInfo: [c1, c2],
        })

        if (score.total >= 60) {
          results.push(score)
        }

        if (results.length >= 100) break
      }
      if (results.length >= 100) break
    }
  }

  // 排序并返回 Top 30
  results.sort((a, b) => b.total - a.total)
  return results.slice(0, 30).map(r => ({
    fullName: r.fullName,
    score: r.total,
    tags: r.tags,
    bazi: baziResult,
    wuxing,
    wuxingLack: lack,
    wuge: r.wuge,
    zodiac: r.zodiac,
    poem: r.poem,
  }))
}

/**
 * 评估单个名字
 */
function evaluateName({ surname, givenName, fullName, baziResult, charInfo }) {
  const { lack, shengXiao } = baziResult

  // 五格计算
  const wuge = calculateWuge(surname, givenName)
  const wugeScoreVal = wugeScore(wuge)

  // 生肖宜忌
  const zodiac = analyzeZodiac(givenName, shengXiao)
  const zodiacScoreVal = zodiacScore(givenName, shengXiao)

  // 诗词匹配
  const poemResult = matchPoem(givenName)
  const poemScoreVal = poemScore(givenName)

  // 五行契合度
  const charWuxings = charInfo.map(c => c?.wuxing || getCharWuxing(c?.char)).filter(Boolean)
  const wuxingScores = charWuxings.map(wx => wuxingMatchScore(lack, wx))
  const wuxingScoreVal = wuxingScores.length > 0
    ? Math.round(wuxingScores.reduce((a, b) => a + b, 0) / wuxingScores.length)
    : 50

  // 字义寓意
  const hasMeaning = charInfo.some(c => c?.meaning)
  const meaningScoreVal = meaningScore(hasMeaning)

  // 综合打分
  const total = calculateTotalScore({
    wuxing: wuxingScoreVal,
    wuge: wugeScoreVal,
    zodiac: zodiacScoreVal,
    poem: poemScoreVal,
    meaning: meaningScoreVal,
  })

  // 标签
  const tags = []
  if (lack.length > 0 && charWuxings.some(wx => lack.includes(wx))) {
    tags.push(`五行补${lack.join('')}`)
  }
  if (wuge.sancai === '吉') tags.push('三才吉')
  if (poemResult.found) tags.push('出自诗词')
  if (hasMeaning) tags.push(charInfo.find(c => c?.meaning)?.meaning || '寓意美好')

  return {
    fullName,
    givenName,
    total,
    tags,
    wuge,
    zodiac,
    poem: poemResult.found ? poemResult.poem : null,
  }
}

/**
 * 公司/店铺起名生成
 */
function generateCompanyNames({ industry, style, nameLength }) {
  const allCandidates = shuffle(getAllCandidates())
  const results = []

  const targetLen = nameLength === '两个字' ? 2 : nameLength === '三个字' ? 3 : nameLength === '四个字' ? 4 : 2

  for (let i = 0; i < 50; i++) {
    const chars = []
    for (let j = 0; j < targetLen; j++) {
      const idx = Math.floor(Math.random() * allCandidates.length)
      chars.push(allCandidates[idx])
    }

    const fullName = chars.map(c => c.char).join('')
    const score = 60 + Math.floor(Math.random() * 30)

    results.push({
      fullName,
      score,
      tags: [industry, style, chars[0]?.meaning || ''].filter(Boolean),
    })
  }

  results.sort((a, b) => b.score - a.score)
  return results.slice(0, 20)
}

/**
 * 网名/笔名生成
 */
function generateNicknames({ style, usage }) {
  const poemWords = shuffle(getAllNameWords())
  const results = []

  for (const word of poemWords.slice(0, 30)) {
    const score = 70 + Math.floor(Math.random() * 25)
    results.push({
      fullName: word,
      score,
      tags: [style, '诗意', usage].filter(Boolean),
    })
  }

  results.sort((a, b) => b.score - a.score)
  return results.slice(0, 20)
}
