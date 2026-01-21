<template>
  <DashboardLayout>
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold text-slate-900 dark:text-white mb-8">Notifications</h1>

      <EmptyState
        v-if="notifications.length === 0"
        icon="bi bi-bell"
        title="You have no notifications"
        message="You're all caught up!"
      />

      <div v-else class="space-y-4">
        <div
          v-for="notification in notifications"
          :key="notification.id"
          :class="[
            'bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6',
            !notification.read ? 'border-l-4 border-indigo-600' : ''
          ]"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="flex items-center mb-2">
                <i
                  :class="[
                    'mr-3 text-xl',
                    notification.type === 'new-location'
                      ? 'bi bi-geo-alt-fill text-indigo-600'
                      : notification.type === 'favorite'
                      ? 'bi bi-heart-fill text-red-500'
                      : 'bi bi-info-circle-fill text-blue-500'
                  ]"
                ></i>
                <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
                  {{ notification.title }}
                </h3>
              </div>
              <p class="text-slate-600 dark:text-slate-400 ml-8">{{ notification.message }}</p>
              <div class="text-sm text-slate-500 dark:text-slate-500 ml-8 mt-2">
                {{ formatDate(notification.date) }}
              </div>
            </div>
            <button
              v-if="!notification.read"
              class="ml-4 p-2 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded"
              @click="markAsRead(notification.id)"
            >
              <i class="bi bi-check-lg"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref } from 'vue'
import DashboardLayout from '../components/layout/DashboardLayout.vue'
import EmptyState from '../components/EmptyState.vue'

const notifications = ref([
  {
    id: 1,
    type: 'new-location',
    title: 'New Location Added',
    message: 'A new study place "Cărturești Oradea" has been added near you!',
    date: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: false
  },
  {
    id: 2,
    type: 'favorite',
    title: 'Location Updated',
    message: 'Your favorite location "Biblioteca Județeană" has updated its hours.',
    date: new Date(Date.now() - 24 * 60 * 60 * 1000),
    read: false
  },
  {
    id: 3,
    type: 'info',
    title: 'Welcome to StudyFlow!',
    message: 'Start exploring study locations and find your perfect focus space.',
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    read: true
  }
])

const formatDate = (date) => {
  const now = new Date()
  const diff = now - date
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (hours < 1) return 'Just now'
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`
  if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`
  return date.toLocaleDateString('en-US')
}

const markAsRead = (id) => {
  const notification = notifications.value.find((n) => n.id === id)
  if (notification) {
    notification.read = true
  }
}
</script>

