<template>
  <van-popup v-model:show="show" round position="bottom" :style="{ padding: '24px' }">
    <div class="tip-modal">
      <h3>感谢支持</h3>
      <p class="tip-desc">觉得好用？请作者喝杯茶 🍵</p>
      <div class="qr-wrap">
        <img :src="wxQr" alt="微信收款码" class="qr-img" />
      </div>
      <p class="tip-hint">长按或截图扫码，感谢您的支持</p>
      <van-button block plain type="primary" @click="show = false">关闭</van-button>
    </div>
  </van-popup>
</template>

<script setup>
import wxQr from '../assets/wx.jpg'
const show = defineModel('show', { type: Boolean, default: false })
</script>

<style scoped>
.tip-modal {
  text-align: center;
}

.tip-modal h3 {
  font-size: 18px;
  margin-bottom: 6px;
  color: var(--color-primary);
}

.tip-desc {
  color: var(--color-text-secondary);
  margin-bottom: 16px;
  font-size: 14px;
}

.qr-wrap {
  width: 200px;
  height: 200px;
  margin: 0 auto 12px;
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.qr-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tip-hint {
  font-size: 12px;
  color: #999;
  margin-bottom: 16px;
}
</style>
