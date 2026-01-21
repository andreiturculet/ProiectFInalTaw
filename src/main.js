import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// Initialize stores after Pinia is installed
import { useThemeStore } from './stores/themeStore'
import { useAuthStore } from './stores/authStore'

try {
  const themeStore = useThemeStore()
  const authStore = useAuthStore()

  // Initialize stores
  themeStore.initTheme()
  authStore.initAuth()
} catch (error) {
  console.error('Error initializing stores:', error)
}

app.mount('#app')