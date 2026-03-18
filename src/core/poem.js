/**
 * 诗词匹配模块
 */
import { findPoemByChars, POEMS } from '../data/poems.js'

/**
 * 为名字查找诗词出处
 * @param {string} givenName - 名字（1-2字）
 * @returns {{ found: boolean, poem?: object, score: number }}
 */
export function matchPoem(givenName) {
  const chars = [...givenName]
  const results = findPoemByChars(chars)

  if (results.length === 0) {
    return { found: false, score: 30 }
  }

  // 取最佳匹配
  const best = results[0]

  // 高亮诗句中的名字用字
  let highlightedContent = best.content
  for (const char of chars) {
    highlightedContent = highlightedContent.replace(
      new RegExp(char, 'g'),
      `<span style="color: var(--color-primary); font-weight: 700;">${char}</span>`
    )
  }

  return {
    found: true,
    poem: {
      title: best.title,
      dynasty: best.dynasty,
      author: best.author,
      content: best.content,
      highlightedContent,
      matchedWord: best.matchedWord,
    },
    score: 90,
  }
}

/**
 * 诗词匹配得分 (0-100)
 */
export function poemScore(givenName) {
  return matchPoem(givenName).score
}
