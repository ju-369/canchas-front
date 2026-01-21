import { createApp } from 'vue'
import App from './App.vue'
import router from './router'


createApp(App)
    .use(router)   // ⬅️ ESTA LÍNEA ES CLAVE
    .mount('#app')

