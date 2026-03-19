import { createApp } from 'vue'
import '@vant/touch-emulator'
import App from './App.vue'
import router from './router'
import 'vant/lib/index.css'
import './styles/variables.css'
import './styles/global.css'

const app = createApp(App)
app.use(router)

// 最少展示 800ms 加载动画，避免闪烁
const minDelay = new Promise(r => setTimeout(r, 800))
const loadingEl = document.getElementById('app-loading')

minDelay.then(() => {
  if (loadingEl) {
    loadingEl.style.transition = 'opacity 0.4s ease'
    loadingEl.style.opacity = '0'
    loadingEl.addEventListener('transitionend', () => loadingEl.remove(), { once: true })
  }
  app.mount('#app')
})
