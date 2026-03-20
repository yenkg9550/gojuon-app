import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css' // 👈 確保這行存在！這是載入 Tailwind 的關鍵

const app = createApp(App)
app.use(router)
app.mount('#app')