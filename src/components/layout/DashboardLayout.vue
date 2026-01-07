<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
    <!-- Sidebar -->
    <aside
      class="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 fixed h-screen z-30 flex flex-col"
    >
      <!-- Logo -->
      <div class="p-6 border-b border-slate-200 dark:border-slate-800">
        <RouterLink to="/" class="flex items-center space-x-2">
          <div
            class="w-10 h-10 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center"
          >
            <i class="bi bi-book text-white text-xl"></i>
          </div>
          <span class="text-xl font-bold text-slate-900 dark:text-white">StudyFlow</span>
        </RouterLink>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Oradea Study Spots</p>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          :class="[
            'flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200',
            isActive(item.path)
              ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          ]"
        >
          <i :class="['text-xl', item.icon]"></i>
          <span class="font-medium">{{ item.label }}</span>
        </RouterLink>
      </nav>

      <!-- User Section -->
      <div class="p-4 border-t border-slate-200 dark:border-slate-800">
        <RouterLink
          to="/profile"
          class="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <img
            :src="userStore.userAvatar"
            :alt="userStore.userName"
            class="w-8 h-8 rounded-full"
          />
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-slate-900 dark:text-white truncate">
              {{ userStore.userName }}
            </p>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              {{ userStore.userPoints }} points
            </p>
          </div>
        </RouterLink>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 ml-64">
      <!-- Top Bar -->
      <header
        class="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800"
      >
        <div class="px-6 py-4">
          <!-- Search Bar -->
          <div class="flex items-center space-x-4">
            <div class="flex-1 relative">
              <BaseInput
                v-model="searchQuery"
                icon="bi bi-search"
                placeholder="Caută locații în Oradea..."
                class="w-full"
              />
            </div>
            <!-- Quick Filters -->
            <div class="flex items-center space-x-2">
              <button
                v-for="filter in quickFilters"
                :key="filter.key"
                :class="[
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  activeQuickFilters.includes(filter.key)
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                ]"
                @click="toggleQuickFilter(filter.key)"
              >
                <i :class="['mr-2', filter.icon]"></i>
                {{ filter.label }}
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="p-6">
        <slot></slot>
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useFilterStore } from '@/stores/filterStore'
import { useUserStore } from '@/stores/userStore'
import BaseInput from '@/components/BaseInput.vue'

const route = useRoute()
const filterStore = useFilterStore()
const userStore = useUserStore()

const navItems = [
  { path: '/', label: 'Acasă', icon: 'bi bi-house-door' },
  { path: '/explore', label: 'Explorează', icon: 'bi bi-compass' },
  { path: '/favorites', label: 'Favorite', icon: 'bi bi-heart' },
  { path: '/map', label: 'Hartă', icon: 'bi bi-geo-alt' },
  { path: '/profile', label: 'Profil', icon: 'bi bi-person' },
  { path: '/settings', label: 'Setări', icon: 'bi bi-gear' }
]

const quickFilters = [
  { key: 'open', label: 'Deschise Acum', icon: 'bi bi-clock' },
  { key: 'quiet', label: 'Liniște', icon: 'bi bi-volume-mute' },
  { key: 'cafes', label: 'Cafenele', icon: 'bi bi-cup-hot' },
  { key: 'libraries', label: 'Biblioteci', icon: 'bi bi-book' }
]

const searchQuery = computed({
  get: () => filterStore.searchQuery,
  set: (value) => filterStore.setSearchQuery(value)
})

const activeQuickFilters = computed(() => {
  const filters = []
  if (filterStore.showOpenOnly) filters.push('open')
  if (filterStore.selectedVibes.includes('Quiet')) filters.push('quiet')
  if (filterStore.selectedVibes.some(v => v.includes('Coffee') || v.includes('Café'))) filters.push('cafes')
  if (filterStore.selectedVibes.some(v => v.includes('Library') || v.includes('Bibliotecă'))) filters.push('libraries')
  return filters
})

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const toggleQuickFilter = (key) => {
  if (key === 'open') {
    filterStore.toggleOpenOnly()
  } else if (key === 'quiet') {
    filterStore.toggleVibe('Quiet')
  } else if (key === 'cafes') {
    if (activeQuickFilters.value.includes('cafes')) {
      filterStore.selectedVibes = filterStore.selectedVibes.filter(v => !v.includes('Coffee') && !v.includes('Café'))
    } else {
      filterStore.toggleVibe('Coffee')
    }
  } else if (key === 'libraries') {
    if (activeQuickFilters.value.includes('libraries')) {
      filterStore.selectedVibes = filterStore.selectedVibes.filter(v => !v.includes('Library') && !v.includes('Bibliotecă'))
    } else {
      filterStore.toggleVibe('Library')
    }
  }
}
</script>
