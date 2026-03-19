<template>
  <footer class="app-footer">
    <div class="footer-inner">
      <!-- 顶部装饰线 -->
      <div class="footer-divider">
        <span class="divider-line"></span>
        <span class="divider-symbol">☯</span>
        <span class="divider-line"></span>
      </div>

      <!-- 微信联系 -->
      <div class="footer-contact" @click="showWx = true">
        <svg class="wechat-icon" viewBox="0 0 24 24" width="18" height="18" fill="#07c160">
          <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05a6.127 6.127 0 0 1-.253-1.736c0-3.54 3.326-6.414 7.43-6.414.258 0 .507.022.76.042C16.672 4.858 13.073 2.188 8.691 2.188zm-2.6 4.408c.56 0 1.016.455 1.016 1.016s-.455 1.016-1.016 1.016-1.016-.455-1.016-1.016.456-1.016 1.016-1.016zm5.218 0c.56 0 1.016.455 1.016 1.016s-.455 1.016-1.016 1.016-1.016-.455-1.016-1.016.456-1.016 1.016-1.016zm4.86 3.318c-3.61 0-6.54 2.557-6.54 5.71 0 3.154 2.93 5.711 6.54 5.711.652 0 1.28-.082 1.88-.237a.724.724 0 0 1 .6.082l1.267.742a.273.273 0 0 0 .139.045.242.242 0 0 0 .243-.247c0-.06-.024-.12-.04-.178l-.26-.986a.495.495 0 0 1 .178-.557C22.337 19.1 23.21 17.48 23.21 15.624c0-3.153-2.93-5.71-6.54-5.71zm-2.446 3.317c.467 0 .847.38.847.847s-.38.847-.847.847-.847-.38-.847-.847.38-.847.847-.847zm4.892 0c.467 0 .847.38.847.847s-.38.847-.847.847-.847-.38-.847-.847.38-.847.847-.847z"/>
        </svg>
        <span>微信联系</span>
      </div>

      <!-- 版权备案 -->
      <div class="footer-legal">
        <p>Copyright © 2025 中文取名神器 All Rights Reserved</p>
        <p><a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">粤ICP备19143919号</a></p>
      </div>
    </div>

    <!-- 微信二维码弹窗 -->
    <van-popup v-model:show="showWx" round :position="isMobile ? 'bottom' : 'center'" :style="popupStyle" :close-on-click-overlay="true">
      <div class="wx-modal">
        <div class="wx-modal-header">
          <h3>微信联系</h3>
          <span class="wx-close" @click="showWx = false">&times;</span>
        </div>
        <p class="wx-desc">扫码添加好友，一对一取名咨询</p>
        <div class="qr-wrap">
          <img :src="mineQr" alt="微信二维码" class="qr-img" />
        </div>
        <p class="wx-hint">长按或截图扫码添加</p>
        <van-button v-if="isMobile" class="wx-close-btn" round plain type="primary" @click="showWx = false">关闭</van-button>
      </div>
    </van-popup>
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'
import mineQr from '../assets/mine.jpg'

const showWx = ref(false)

// 检测是否移动端
const isMobile = computed(() => window.innerWidth < 768)

// 弹窗样式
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
.app-footer {
  background: linear-gradient(180deg, #2a1a1a 0%, #1a0e0e 100%);
  color: rgba(255, 255, 255, 0.5);
  padding: 32px 16px 24px;
  font-size: 12px;
}

.footer-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

/* 装饰线 */
.footer-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 280px;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(212, 168, 83, 0.25), transparent);
}

.divider-symbol {
  color: rgba(212, 168, 83, 0.35);
  font-size: 16px;
}

/* 微信联系 */
.footer-contact {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.6);
  padding: 8px 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  transition: all 0.25s;
  font-size: 13px;
}

.footer-contact:hover {
  color: #fff;
  border-color: rgba(212, 168, 83, 0.4);
  background: rgba(212, 168, 83, 0.08);
}

/* 版权备案 */
.footer-legal {
  text-align: center;
  line-height: 2;
  color: rgba(255, 255, 255, 0.35);
}

.footer-legal a {
  color: rgba(255, 255, 255, 0.35);
  text-decoration: none;
  transition: color 0.2s;
}

.footer-legal a:hover {
  color: var(--color-gold);
}

/* 弹窗 */
.wx-modal {
  text-align: center;
  position: relative;
}

.wx-modal-header {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 6px;
}

.wx-modal h3 {
  font-size: 18px;
  color: var(--color-primary);
}

.wx-close {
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

.wx-close:hover {
  color: var(--color-primary);
}

.wx-desc {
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

.wx-hint {
  font-size: 12px;
  color: #999;
  margin-bottom: 20px;
}

.wx-close-btn {
  min-width: 120px;
}

/* PC 端弹窗优化 */
@media (min-width: 768px) {
  .wx-modal h3 {
    font-size: 20px;
  }

  .wx-desc {
    font-size: 15px;
    margin-bottom: 24px;
  }

  .qr-wrap {
    width: 240px;
    margin-bottom: 20px;
  }

  .wx-hint {
    font-size: 13px;
    margin-bottom: 24px;
  }
}
</style>
