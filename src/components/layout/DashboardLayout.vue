<template>
  <div class="min-h-screen bg-slate-50 flex">
    <!-- Sidebar -->
    <aside class="w-64 bg-white border-r border-slate-200 fixed h-screen z-30 flex flex-col">
      <!-- Logo -->
      <div class="p-6 border-b border-slate-200">
        <RouterLink to="/" class="flex items-center space-x-2">
          <div class="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <i class="bi bi-book text-white text-xl"></i>
          </div>
          <span class="text-xl font-bold text-black">StudyFlow</span>
        </RouterLink>
        <p class="text-xs text-slate-500 mt-1">Oradea Study Spots</p>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          :class="[
            'flex items-center space-x-3 px-4 py-3 rounded-lg',
            isActive(item.path)
              ? 'bg-indigo-50 text-indigo-600'
              : 'text-black'
          ]"
        >
          <i :class="['text-xl', item.icon]"></i>
          <span class="font-medium">{{ item.label }}</span>
        </RouterLink>
      </nav>

      <!-- User Section -->
      <div class="p-4 border-t border-slate-200">
        <RouterLink
          v-if="isLoggedIn"
          to="/profile"
          class="flex items-center space-x-3 px-4 py-3 rounded-lg"
        >
          <div class="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">
            {{ userInitials }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-black truncate">
              {{ currentUser?.name || 'User' }}
            </p>
          </div>
        </RouterLink>
        <RouterLink
          v-else
          to="/login"
          class="flex items-center space-x-3 px-4 py-3 rounded-lg text-black"
        >
          <i class="bi bi-box-arrow-in-right text-xl"></i>
          <span class="font-medium">Login</span>
        </RouterLink>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 ml-64">
      <!-- Top Bar -->
      <header class="sticky top-0 z-20 bg-white border-b border-slate-200">
        <div class="px-6 py-4">
          <div class="flex items-center space-x-4">
            <div class="flex-1 relative">
              <BaseInput
                v-model="searchQuery"
                icon="bi bi-search"
                placeholder="Search locations in Oradea..."
                class="w-full"
              />
            </div>
            <!-- Quick Filters -->
            <div class="flex items-center space-x-2">
              <button
                v-for="filter in quickFilters"
                :key="filter.key"
                :class="[
                  'px-4 py-2 rounded-lg text-sm font-medium',
                  activeQuickFilters.includes(filter.key)
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700'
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
import { useRoute, RouterLink } from 'vue-router'
import { useFilterStore } from '../../stores/filterStore'
import { useAuthStore } from '../../stores/authStore'
import BaseInput from '../../components/BaseInput.vue'

const route = useRoute()
const filterStore = useFilterStore()
const authStore = useAuthStore()

const navItems = [
  { path: '/', label: 'Home', icon: 'bi bi-house-door' },
  { path: '/explore', label: 'Explore', icon: 'bi bi-compass' },
  { path: '/favorites', label: 'Favorites', icon: 'bi bi-heart' },
  { path: '/map', label: 'Map', icon: 'bi bi-geo-alt' },
  { path: '/profile', label: 'Profile', icon: 'bi bi-person' },
  { path: '/settings', label: 'Settings', icon: 'bi bi-gear' }
]

const quickFilters = [
  { key: 'open', label: 'Open Now', icon: 'bi bi-clock' },
  { key: 'cafes', label: 'Cafes', icon: 'bi bi-cup-hot' },
  { key: 'libraries', label: 'Libraries', icon: 'bi bi-book' }
]

const searchQuery = computed({
  get: () => filterStore.searchQuery,
  set: (value) => filterStore.setSearchQuery(value)
})

const activeQuickFilters = computed(() => {
  const filters = []
  if (filterStore.showOpenOnly) filters.push('open')
  if (filterStore.showCafes) filters.push('cafes')
  if (filterStore.showLibraries) filters.push('libraries')
  return filters
})

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const toggleQuickFilter = (key) => {
  if (key === 'open') {
    filterStore.toggleOpenOnly()
  } else if (key === 'cafes') {
    filterStore.toggleCafes()
  } else if (key === 'libraries') {
    filterStore.toggleLibraries()
  }
}

const isLoggedIn = computed(() => authStore.isLoggedIn)
const currentUser = computed(() => authStore.currentUser)
const userInitials = computed(() => authStore.userInitials)
</script>

