<template>
  <DashboardLayout>
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold text-slate-900 mb-8">Profile</h1>

      <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mb-6">
        <div class="flex items-center justify-between mb-6">
          <div class="flex items-center">
            <div class="w-24 h-24 rounded-full bg-indigo-600 text-white flex items-center justify-center text-3xl font-bold mr-6">
              {{ userInitials }}
            </div>
            <div>
              <h2 class="text-3xl font-bold text-slate-900 mb-2">{{ currentUser?.name || 'User' }}</h2>
              <p class="text-slate-600">{{ currentUser?.email || '' }}</p>
              <p v-if="currentUser?.description" class="text-slate-600 mt-2">{{ currentUser.description }}</p>
            </div>
          </div>
          <RouterLink to="/profile/edit">
            <BaseButton
              variant="primary"
              icon="bi bi-pencil"
            >
              Edit Profile
            </BaseButton>
          </RouterLink>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div class="text-3xl font-bold text-slate-900 mb-1">{{ totalStudyHours }}</div>
          <div class="text-sm text-slate-600">Study Hours</div>
        </div>

        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div class="text-3xl font-bold text-slate-900 mb-1">{{ userPoints }}</div>
          <div class="text-sm text-slate-600">Points</div>
        </div>

        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div class="text-3xl font-bold text-slate-900 mb-1">{{ studyStreak }}</div>
          <div class="text-sm text-slate-600">Consecutive Days</div>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <BaseButton
          variant="outline"
          icon="bi bi-box-arrow-right"
          @click="handleLogout"
        >
          Log Out
        </BaseButton>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { RouterLink } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import { useAuthStore } from '../stores/authStore'
import DashboardLayout from '../components/layout/DashboardLayout.vue'
import BaseButton from '../components/BaseButton.vue'

const router = useRouter()
const userStore = useUserStore()
const authStore = useAuthStore()

const totalStudyHours = computed(() => userStore.totalStudyHours)
const userPoints = computed(() => userStore.userPoints)
const studyStreak = computed(() => userStore.studyStreak)
const currentUser = computed(() => authStore.currentUser)
const userInitials = computed(() => authStore.userInitials)

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

