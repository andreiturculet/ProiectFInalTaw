<template>
  <RouterView />
</template>

<script setup>
import { watch } from 'vue'
import { useRouter } from 'vue-router'
import { RouterView } from 'vue-router'
import { useThemeStore } from './stores/themeStore'
import { useAuthStore } from './stores/authStore'
import { useFavoriteStore } from './stores/favoriteStore'

const router = useRouter()
const themeStore = useThemeStore()
const authStore = useAuthStore()
const favoriteStore = useFavoriteStore()

// Watcher: darkMode
watch(
  () => themeStore.darkMode,
  (isDark) => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  },
  { immediate: true }
)

// Watcher: isLoggedIn redirect
watch(
  () => authStore.isLoggedIn,
  (isLoggedIn) => {
    if (!isLoggedIn && router.currentRoute.value.path === '/profile') {
      router.push('/')
    }
  }
)

// Watcher: favorites to localStorage
watch(
  () => favoriteStore.favorites,
  () => {
    favoriteStore.saveToLocalStorage()
  },
  { deep: true }
)
</script>

