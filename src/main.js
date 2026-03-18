import { createApp } from 'vue'
import '@vant/touch-emulator'
import App from './App.vue'
import router from './router'
import 'vant/lib/index.css'
import './styles/variables.css'
import './styles/global.css'

const app = createApp(App)
app.use(router)
app.mount('#app')
