<template>
  <van-popup v-model:show="show" round :position="isMobile ? 'bottom' : 'center'" :style="popupStyle" :close-on-click-overlay="true">
    <div class="tip-modal">
      <div class="tip-modal-header">
        <h3>感谢支持</h3>
        <span class="tip-close" @click="show = false">&times;</span>
      </div>
      <p class="tip-desc">觉得好用？请作者喝杯茶 🍵</p>
      <div class="qr-wrap">
        <img :src="wxQr" alt="微信收款码" class="qr-img" />
      </div>
      <p class="tip-hint">长按或截图扫码，感谢您的支持</p>
      <van-button v-if="isMobile" class="tip-close-btn" round plain type="primary" @click="show = false">关闭</van-button>
    </div>
  </van-popup>
</template>

<script setup>
import { computed } from 'vue'
import wxQr from '../assets/wx.jpg'

const show = defineModel('show', { type: Boolean, default: false })

const isMobile = computed(() => window.innerWidth < 768)

const popupStyle = computed(() => {
  if (isMobile.value) {
    return { padding: '24px' }
  }
  return {
    padding: '32px',
    width: '400px',
    maxWidth: '90vw'
  }
})
</script>

<style scoped>
.tip-modal {
  text-align: center;
  position: relative;
}

.tip-modal-header {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 6px;
}

.tip-modal h3 {
  font-size: 18px;
  color: var(--color-primary);
}

.tip-close {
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

.tip-close:hover {
  color: var(--color-primary);
}

.tip-desc {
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

.tip-hint {
  font-size: 12px;
  color: #999;
  margin-bottom: 20px;
}

.tip-close-btn {
  min-width: 120px;
}

@media (min-width: 768px) {
  .tip-modal h3 {
    font-size: 20px;
  }

  .tip-desc {
    font-size: 15px;
    margin-bottom: 24px;
  }

  .qr-wrap {
    width: 240px;
    margin-bottom: 20px;
  }

  .tip-hint {
    font-size: 13px;
    margin-bottom: 24px;
  }
}
</style>
