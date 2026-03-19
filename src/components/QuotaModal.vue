<template>
  <van-popup v-model:show="show" round :position="isMobile ? 'bottom' : 'center'" :style="popupStyle" :close-on-click-overlay="true">
    <div class="quota-modal">
      <div class="quota-modal-header">
        <h3>解锁完整分析</h3>
        <span class="quota-close" @click="show = false">&times;</span>
      </div>
      <p class="quota-desc">添加作者微信，备注「取名兑换码」获取解锁码</p>
      <div class="qr-wrap">
        <img :src="mineQr" alt="微信二维码" class="qr-img" />
      </div>
      <p class="quota-hint">长按或截图扫码添加</p>

      <!-- 兑换码输入 -->
      <div class="redeem-section">
        <div class="redeem-row">
          <input v-model="redeemInput" type="text" class="redeem-input" placeholder="输入兑换码" @keyup.enter="onRedeem" />
          <button class="redeem-btn" :disabled="!redeemInput.trim() || redeeming" @click="onRedeem">兑换</button>
        </div>
        <p v-if="redeemMsg" class="redeem-msg" :class="redeemSuccess ? 'msg-success' : 'msg-error'">{{ redeemMsg }}</p>
      </div>

      <van-button v-if="isMobile" class="quota-close-btn" round plain type="primary" @click="show = false">关闭</van-button>
    </div>
  </van-popup>
</template>

<script setup>
import { ref, computed } from 'vue'
import { redeemCode } from '../core/quota.js'
import mineQr from '../assets/mine.jpg'

const emit = defineEmits(['redeemed'])
const show = defineModel('show', { type: Boolean, default: false })

const isMobile = computed(() => window.innerWidth < 768)
const popupStyle = computed(() => {
  if (isMobile.value) {
    return { padding: '24px' }
  }
  return { padding: '32px', width: '400px', maxWidth: '90vw' }
})

const redeemInput = ref('')
const redeemMsg = ref('')
const redeemSuccess = ref(false)
const redeeming = ref(false)

function onRedeem() {
  const code = redeemInput.value.trim()
  if (!code) return
  redeeming.value = true
  try {
    const result = redeemCode(code)
    redeemMsg.value = result.message
    redeemSuccess.value = result.success
    if (result.success) {
      setTimeout(() => {
        show.value = false
        redeemInput.value = ''
        redeemMsg.value = ''
        emit('redeemed')
      }, 1200)
    }
  } catch {
    redeemMsg.value = '兑换失败，请重试'
    redeemSuccess.value = false
  } finally {
    redeeming.value = false
  }
}
</script>

<style scoped>
.quota-modal {
  text-align: center;
  position: relative;
}

.quota-modal-header {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 6px;
}

.quota-modal h3 {
  font-size: 18px;
  color: var(--color-primary);
}

.quota-close {
  position: absolute;
  right: -8px;
  top: -8px;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: #999;
  cursor: pointer;
  transition: color 0.2s;
  line-height: 1;
}

.quota-close:hover {
  color: var(--color-primary);
}

.quota-desc {
  color: var(--color-text-secondary);
  margin-bottom: 20px;
  font-size: 14px;
}

.qr-wrap {
  width: 220px;
  margin: 0 auto 16px;
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.qr-img {
  width: 100%;
  height: auto;
  display: block;
}

.quota-hint {
  font-size: 12px;
  color: #999;
  margin-bottom: 20px;
}

/* 兑换码区域 */
.redeem-section {
  border-top: 1px solid var(--color-border);
  padding-top: 16px;
  margin-top: 4px;
}

.redeem-row {
  display: flex;
  gap: 8px;
}

.redeem-input {
  flex: 1;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.redeem-input:focus {
  border-color: var(--color-primary);
}

.redeem-input::placeholder {
  color: #bbb;
}

.redeem-btn {
  height: 38px;
  padding: 0 20px;
  border: none;
  border-radius: var(--radius-sm);
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity 0.2s;
}

.redeem-btn:hover {
  opacity: 0.9;
}

.redeem-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.redeem-msg {
  margin-top: 10px;
  font-size: 13px;
}

.msg-success {
  color: var(--color-wood, #2e7d32);
}

.msg-error {
  color: var(--color-fire, #c41a1a);
}

.quota-close-btn {
  min-width: 120px;
  margin-top: 16px;
}

@media (min-width: 768px) {
  .quota-modal h3 {
    font-size: 20px;
  }

  .quota-desc {
    font-size: 15px;
    margin-bottom: 24px;
  }

  .qr-wrap {
    width: 240px;
    margin-bottom: 20px;
  }

  .quota-hint {
    font-size: 13px;
    margin-bottom: 24px;
  }
}
</style>
