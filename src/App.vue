<template>
  <RouterView />
</template>

<script setup>
import { watch, onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useThemeStore } from '@/stores/themeStore'

const themeStore = useThemeStore()

// Watch for dark mode changes and apply to html element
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

onMounted(() => {
  themeStore.initTheme()
})
</script>
