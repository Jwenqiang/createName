/**
 * 解锁管理模块
 * 兑换码解锁完整分析内容，有效期 3 天
 */

const STORAGE_KEY = 'cname_unlock'
const EXPIRE_MS = 3 * 24 * 60 * 60 * 1000 // 3天

// 有效兑换码列表
const REDEEM_CODES = new Set([
  '3SHH-36KC-FSUY', 'GQS3-RVCD-TZY2', 'WYKW-S573-8K3Y',
  'S7XE-C5NA-DABL', 'DJRT-YFB5-6CME', 'T7CS-PL5Y-B76S',
  'G757-SQVZ-U2UC', 'B3WJ-ZSZP-E6LK', 'CSQM-APSC-PWY9',
  'GBE6-L39K-UWBH', 'K5V5-LQE6-8YSV', 'JSFA-QKNY-GGNW',
])

// 永久解锁码，不受 3 天有效期限制
const PERMANENT_CODES = new Set([
  'JOVEN2018VIP',
])

function getData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function ensureData() {
  let data = getData()
  if (!data) {
    data = { unlocked: false, unlockTime: null, redeemed: [] }
    saveData(data)
  }
  return data
}

/**
 * 是否已解锁且未过期
 */
export function isPaidUser() {
  const data = getData()
  if (!data || !data.unlocked || !data.unlockTime) return false
  if (data.permanent) return true
  if (Date.now() - data.unlockTime > EXPIRE_MS) {
    data.unlocked = false
    data.unlockTime = null
    saveData(data)
    return false
  }
  return true
}

/**
 * 获取剩余有效时间（毫秒），未解锁返回 0
 */
export function getRemainTime() {
  const data = getData()
  if (!data || !data.unlocked || !data.unlockTime) return 0
  const remain = EXPIRE_MS - (Date.now() - data.unlockTime)
  return remain > 0 ? remain : 0
}

/**
 * 兑换码解锁
 * @param {string} code
 * @returns {{ success: boolean, message: string }}
 */
export function redeemCode(code) {
  const upper = code.trim().toUpperCase()

  const isValid = REDEEM_CODES.has(upper) || PERMANENT_CODES.has(upper)
  if (!isValid) {
    return { success: false, message: '无效兑换码' }
  }

  const data = ensureData()

  if (data.redeemed.includes(upper)) {
    return { success: false, message: '该兑换码已使用' }
  }

  const isPermanent = PERMANENT_CODES.has(upper)
  data.unlocked = true
  data.unlockTime = Date.now()
  if (isPermanent) data.permanent = true
  data.redeemed.push(upper)
  saveData(data)
  return { success: true, message: isPermanent ? '解锁成功！已开启永久完整分析' : '解锁成功！有效期 3 天' }
}
