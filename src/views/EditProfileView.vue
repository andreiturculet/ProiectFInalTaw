<template>
  <DashboardLayout>
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold text-slate-900 mb-8">Edit Profile</h1>

      <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <form @submit.prevent="handleSave">
          <!-- Name -->
          <div class="mb-6">
            <label class="block text-sm font-medium text-slate-700 mb-2">
              Name
            </label>
            <BaseInput
              v-model="formData.name"
              placeholder="Enter your name"
              icon="bi bi-person"
            />
          </div>

          <!-- Description -->
          <div class="mb-6">
            <label class="block text-sm font-medium text-slate-700 mb-2">
              Description
            </label>
            <textarea
              v-model="formData.description"
              placeholder="Add a description about yourself..."
              class="block w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-400 focus:outline-none"
              rows="4"
            ></textarea>
          </div>

          <!-- Profile Image (placeholder) -->
          <div class="mb-6">
            <label class="block text-sm font-medium text-slate-700 mb-2">
              Profile Image
            </label>
            <BaseInput
              v-model="formData.avatar"
              placeholder="Feature in development"
              icon="bi bi-image"
              disabled
            />
          </div>

          <!-- Buttons -->
          <div class="flex items-center space-x-4">
            <BaseButton
              type="submit"
              variant="primary"
              icon="bi bi-check-circle"
            >
              Save
            </BaseButton>
            <BaseButton
              type="button"
              variant="outline"
              icon="bi bi-x-circle"
              @click="handleCancel"
            >
              Cancel
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import DashboardLayout from '../components/layout/DashboardLayout.vue'
import BaseInput from '../components/BaseInput.vue'
import BaseButton from '../components/BaseButton.vue'

const router = useRouter()
const authStore = useAuthStore()

const formData = ref({
  name: '',
  description: '',
  avatar: null
})

// Watch for user changes and update form
watch(
  () => authStore.currentUser,
  (user) => {
    if (user) {
      formData.value = {
        name: user.name || '',
        description: user.description || '',
        avatar: user.avatar || null
      }
    }
  },
  { immediate: true }
)

onMounted(() => {
  if (authStore.currentUser) {
    formData.value = {
      name: authStore.currentUser.name || '',
      description: authStore.currentUser.description || '',
      avatar: authStore.currentUser.avatar || null
    }
  }
})

const handleSave = () => {
  authStore.updateProfile({
    name: formData.value.name,
    description: formData.value.description,
    avatar: formData.value.avatar
  })
  router.push('/profile')
}

const handleCancel = () => {
  router.push('/profile')
}
</script>



