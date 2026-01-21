<template>
  <DashboardLayout>
    <div class="max-w-md mx-auto">
      <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h1 class="text-3xl font-bold text-slate-900 mb-6">Create Account</h1>

        <form @submit.prevent="handleRegister" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Name</label>
            <BaseInput
              v-model="name"
              type="text"
              placeholder="Your full name"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Email</label>
            <BaseInput
              v-model="email"
              type="email"
              placeholder="email@example.com"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Password</label>
            <BaseInput
              v-model="password"
              type="password"
              placeholder="Your password"
              required
            />
          </div>

          <BaseButton type="submit" variant="primary" class="w-full">
            Create Account
          </BaseButton>
        </form>

        <div class="mt-6 text-center">
          <p class="text-sm text-slate-600">
            Already have an account?
            <RouterLink to="/login" class="text-indigo-600">Login</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import DashboardLayout from '../components/layout/DashboardLayout.vue'
import BaseInput from '../components/BaseInput.vue'
import BaseButton from '../components/BaseButton.vue'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const password = ref('')

const handleRegister = () => {
  authStore.register(name.value, email.value, password.value)
  router.push('/')
}
</script>


