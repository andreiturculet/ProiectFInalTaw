<template>
  <DashboardLayout>
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold text-slate-900 dark:text-white mb-8">Settings</h1>

      <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 mb-6">
        <h2 class="text-xl font-semibold text-slate-900 dark:text-white mb-4">Appearance</h2>
        <div class="flex items-center justify-between py-4">
          <div>
            <div class="font-medium text-slate-900 dark:text-white mb-1">Dark Mode</div>
            <div class="text-sm text-slate-600 dark:text-slate-400">Switch between light and dark theme</div>
          </div>
          <button
            :class="[
              'relative inline-flex h-6 w-11 items-center rounded-full',
              darkMode ? 'bg-indigo-600' : 'bg-slate-300'
            ]"
            @click="toggleDarkMode"
          >
            <span
              :class="[
                'inline-block h-4 w-4 transform rounded-full bg-white',
                darkMode ? 'translate-x-6' : 'translate-x-1'
              ]"
            ></span>
          </button>
        </div>
      </div>

      <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
        <h2 class="text-xl font-semibold text-slate-900 dark:text-white mb-4">About</h2>
        <div class="space-y-3 text-slate-600 dark:text-slate-400">
          <div>
            <span class="font-medium">Versiune:</span> 1.0.0
          </div>
          <div>
            <span class="font-medium">About StudyFlow:</span> Find your perfect study place in
            Oradea.
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { computed, watch } from 'vue'
import { useThemeStore } from '../stores/themeStore'
import DashboardLayout from '../components/layout/DashboardLayout.vue'

const themeStore = useThemeStore()

const darkMode = computed(() => themeStore.isDarkMode)

const toggleDarkMode = () => {
  themeStore.toggleTheme()
}

// Watcher: darkMode
watch(
  () => darkMode.value,
  () => {
    themeStore.applyTheme()
  }
)
</script>

