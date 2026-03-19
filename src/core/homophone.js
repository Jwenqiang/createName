/**
 * 谐音分析模块
 * 使用 pinyin-pro 库获取拼音 + 谐音褒贬词库
 */

import { pinyin } from 'pinyin-pro'
import { getAllCandidates } from '../data/nameChars.js'

/**
 * 获取字的拼音（不带声调）
 */
export function getPinyin(char) {
  const py = pinyin(char, { toneType: 'none', type: 'array' })
  return py && py[0] ? py[0] : null
}

/**
 * 获取姓名的完整拼音
 */
export function getNamePinyin(name) {
  return pinyin(name, { toneType: 'none', type: 'array' }).join(' ')
}

// 谐音负面词库（拼音 -> 负面含义）
const NEGATIVE_HOMOPHONES = {
  'si': ['死', '丝（屌丝）'],
  'sang': ['丧'],
  'shuai': ['衰'],
  'mei': ['霉', '没'],
  'ku': ['苦', '哭'],
  'nan': ['难', '男（女性用）'],
  'fan': ['烦', '犯'],
  'du': ['毒', '赌', '堵'],
  'sha': ['傻', '杀'],
  'chou': ['丑', '臭'],
  'huai': ['坏', '怀（孕）'],
  'bing': ['病', '饼'],
  'po': ['破', '泼'],
  'lan': ['烂', '懒'],
  'zang': ['脏', '葬'],
  'gui': ['鬼', '跪'],
  'qiong': ['穷'],
  'shu': ['输', '鼠'],
  'bai': ['败', '白（白干）'],
  'dai': ['呆', '歹'],
  'zei': ['贼'],
  'pian': ['骗', '偏'],
  'tou': ['偷', '头（光头）'],
  'gun': ['滚', '棍'],
  'pi': ['屁', '痞'],
  'gou': ['狗', '苟'],
  'zhu': ['猪', '住（停滞）'],
  'niu': ['牛（吹牛）'],
  'ji': ['鸡', '急', '饥'],
  'che': ['扯'],
  'hun': ['混', '昏', '荤'],
  'mang': ['忙', '盲', '莽'],
  'lei': ['累', '泪'],
  'lao': ['老', '捞'],
  'ai': ['矮', '哀', '癌'],
  'hei': ['黑'],
  'huang': ['荒', '慌'],
  'kong': ['空', '恐'],
  'luan': ['乱'],
  'mo': ['魔', '末', '没'],
}

// 谐音正面词库
const POSITIVE_HOMOPHONES = {
  'fu': ['福', '富'],
  'gui': ['贵'],
  'ji': ['吉', '积'],
  'xiang': ['祥', '翔', '香'],
  'rui': ['瑞', '锐'],
  'an': ['安'],
  'le': ['乐'],
  'xi': ['喜', '熙'],
  'sheng': ['胜', '盛', '升'],
  'long': ['龙', '隆'],
  'feng': ['凤', '丰'],
  'hua': ['华', '花'],
  'mei': ['美'],
  'hao': ['好', '豪'],
  'jia': ['佳', '嘉', '家'],
  'yu': ['玉', '裕', '誉'],
  'xin': ['新', '欣', '馨'],
  'ming': ['明', '名', '鸣'],
  'cheng': ['成', '诚', '程'],
  'da': ['达', '大'],
  'qiang': ['强'],
  'kang': ['康'],
  'tai': ['泰'],
  'ping': ['平'],
  'wen': ['文', '稳', '温'],
  'de': ['德'],
  'zhi': ['智', '志'],
  'ying': ['英', '赢', '颖'],
  'cai': ['才', '财'],
  'bao': ['宝'],
  'guang': ['光', '广'],
  'yong': ['勇', '永'],
  'liang': ['亮', '良'],
  'shan': ['善'],
  'zheng': ['正'],
  'run': ['润'],
  'qing': ['清', '晴', '庆'],
}

/**
 * 分析姓名谐音
 * @param {string} fullName - 完整姓名
 * @returns {{ score, positives, negatives, combinations }}
 */
export function analyzeHomophone(fullName) {
  const chars = [...fullName]
  const pinyins = chars.map(c => getPinyin(c)).filter(Boolean)

  const positives = []
  const negatives = []

  // 单字谐音检查
  for (let i = 0; i < chars.length; i++) {
    const py = pinyins[i]
    if (!py) continue

    if (NEGATIVE_HOMOPHONES[py]) {
      negatives.push({
        char: chars[i],
        pinyin: py,
        homophones: NEGATIVE_HOMOPHONES[py],
        desc: `"${chars[i]}"(${py}) 谐音：${NEGATIVE_HOMOPHONES[py].join('、')}`,
      })
    }
    if (POSITIVE_HOMOPHONES[py]) {
      positives.push({
        char: chars[i],
        pinyin: py,
        homophones: POSITIVE_HOMOPHONES[py],
        desc: `"${chars[i]}"(${py}) 谐音：${POSITIVE_HOMOPHONES[py].join('、')}`,
      })
    }
  }

  // 双字连读谐音检查（姓+名第一字，名字两字）
  const combinations = []
  for (let i = 0; i < pinyins.length - 1; i++) {
    const combo = pinyins[i] + pinyins[i + 1]
    const comboChars = chars[i] + chars[i + 1]

    // 常见负面连读
    const negCombos = {
      'wangdan': '王蛋（混蛋）',
      'dushi': '杜诗（堵死）',
      'shilai': '史赖（死赖）',
      'bairi': '白日（白日做梦）',
      'feifei': '非非（想入非非）',
      'laishi': '赖世（赖死）',
      'meiyu': '没有',
      'wuliao': '无聊',
      'wunai': '无奈',
      'wuli': '无力/无理',
      'wuming': '无名/无命',
      'buhao': '不好',
      'buming': '不明',
      'buli': '不利',
    }

    if (negCombos[combo]) {
      combinations.push({
        chars: comboChars,
        pinyin: combo,
        meaning: negCombos[combo],
        type: 'negative',
      })
    }
  }

  // 评分
  let score = 80
  score -= negatives.length * 12
  score -= combinations.filter(c => c.type === 'negative').length * 15
  score += positives.length * 5
  score = Math.max(15, Math.min(100, score))

  return { score, positives, negatives, combinations }
}

/**
 * 基于谐音分析给出改名建议
 * @param {string} fullName
 * @param {object} homophoneResult - analyzeHomophone 的结果
 * @returns {string[]} 建议列表
 */
export function getHomophoneSuggestions(fullName, homophoneResult) {
  const suggestions = []

  if (homophoneResult.negatives.length === 0 && homophoneResult.combinations.length === 0) {
    suggestions.push('此名字谐音良好，无明显负面谐音')
    if (homophoneResult.positives.length > 0) {
      suggestions.push(`正面谐音：${homophoneResult.positives.map(p => p.desc).join('；')}`)
    }
    return suggestions
  }

  for (const neg of homophoneResult.negatives) {
    suggestions.push(`注意："${neg.char}" 可能谐音 ${neg.homophones.join('、')}，日常称呼中可能产生不雅联想`)
  }

  for (const combo of homophoneResult.combinations) {
    if (combo.type === 'negative') {
      suggestions.push(`连读注意："${combo.chars}" 连读谐音 "${combo.meaning}"`)
    }
  }

  suggestions.push('建议：可考虑更换谐音不佳的字，保留五行属性相同的替代字')

  return suggestions
}

/**
 * 根据拼音反查所有同音字（从候选字库中查找）
 * @param {string} py
 * @returns {string[]}
 */
export function getCharsByPinyin(py) {
  if (!py) return []
  const all = getAllCandidates()
  return all.map(item => item.char).filter(c => getPinyin(c) === py)
}

/**
 * 生成同音替代名字（保持读音不变，换不同字，结合五行筛选）
 * @param {string} surname - 姓氏
 * @param {string} givenName - 名字
 * @param {object} bazi - 八字分析结果 { lack, shengXiao, wuxing }
 * @param {Function} getCharWuxing - 获取字五行的函数
 * @param {Function} calcWuge - calculateWuge 函数
 * @param {Function} calcWugeScore - wugeScore 函数
 * @returns {Array<{ name, pinyin, score, tags, reason }>}
 */
export function generateHomophoneNames(surname, givenName, bazi, getCharWuxing, calcWuge, calcWugeScore) {
  const nameChars = [...givenName]
  const namePinyins = nameChars.map(c => getPinyin(c)).filter(Boolean)

  if (namePinyins.length === 0) return []

  const lack = bazi.lack || []
  const results = []
  const seen = new Set()
  seen.add(givenName)

  if (nameChars.length === 1) {
    const alts = getCharsByPinyin(namePinyins[0])
    for (const c of alts) {
      if (c === nameChars[0]) continue
      if (seen.has(c)) continue
      seen.add(c)

      const name = surname + c
      const wx = getCharWuxing(c)
      const tags = []
      let bonus = 0
      if (wx && lack.includes(wx)) { tags.push(`补${wx}`); bonus += 10 }
      else if (wx) { tags.push(wx) }
      tags.push(`同音"${namePinyins[0]}"`)

      const homo = analyzeHomophone(name)
      if (homo.negatives.length > 0) continue

      const wg = calcWuge(surname, c)
      const ws = calcWugeScore(wg)
      if (ws < 50) continue

      results.push({ name, pinyin: getNamePinyin(name), score: Math.min(98, ws + bonus), tags, reason: `与原名同音，换字"${c}"` })
      if (results.length >= 10) break
    }
  } else {
    const alt0 = getCharsByPinyin(namePinyins[0]).filter(c => c !== nameChars[0])
    const alt1 = getCharsByPinyin(namePinyins[1]).filter(c => c !== nameChars[1])

    for (const c of alt0.slice(0, 15)) {
      const gn = c + nameChars[1]
      if (seen.has(gn)) continue
      seen.add(gn)
      const name = surname + gn
      const homo = analyzeHomophone(name)
      if (homo.negatives.length > 0) continue
      const wx = getCharWuxing(c)
      const tags = []
      let bonus = 0
      if (wx && lack.includes(wx)) { tags.push(`补${wx}`); bonus += 10 }
      else if (wx) { tags.push(wx) }
      tags.push(`换"${nameChars[0]}"→"${c}"`)
      const wg = calcWuge(surname, gn)
      const ws = calcWugeScore(wg)
      if (ws < 50) continue
      results.push({ name, pinyin: getNamePinyin(name), score: Math.min(98, ws + bonus), tags, reason: `第一字同音替换` })
    }

    for (const c of alt1.slice(0, 15)) {
      const gn = nameChars[0] + c
      if (seen.has(gn)) continue
      seen.add(gn)
      const name = surname + gn
      const homo = analyzeHomophone(name)
      if (homo.negatives.length > 0) continue
      const wx = getCharWuxing(c)
      const tags = []
      let bonus = 0
      if (wx && lack.includes(wx)) { tags.push(`补${wx}`); bonus += 10 }
      else if (wx) { tags.push(wx) }
      tags.push(`换"${nameChars[1]}"→"${c}"`)
      const wg = calcWuge(surname, gn)
      const ws = calcWugeScore(wg)
      if (ws < 50) continue
      results.push({ name, pinyin: getNamePinyin(name), score: Math.min(98, ws + bonus), tags, reason: `第二字同音替换` })
    }

    for (const c0 of alt0.slice(0, 8)) {
      for (const c1 of alt1.slice(0, 8)) {
        const gn = c0 + c1
        if (seen.has(gn)) continue
        seen.add(gn)
        const name = surname + gn
        const homo = analyzeHomophone(name)
        if (homo.negatives.length > 0) continue
        const wx0 = getCharWuxing(c0)
        const wx1 = getCharWuxing(c1)
        const tags = []
        let bonus = 0
        if (wx0 && lack.includes(wx0)) bonus += 5
        if (wx1 && lack.includes(wx1)) bonus += 5
        if (bonus > 0) tags.push('补五行')
        tags.push('全字替换')
        const wg = calcWuge(surname, gn)
        const ws = calcWugeScore(wg)
        if (ws < 50) continue
        results.push({ name, pinyin: getNamePinyin(name), score: Math.min(98, ws + bonus), tags, reason: `两字同音替换` })
        if (results.length >= 20) break
      }
      if (results.length >= 20) break
    }
  }

  results.sort((a, b) => b.score - a.score)
  return results.slice(0, 8)
}
