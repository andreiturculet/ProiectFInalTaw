<template>
  <DashboardLayout>
    <div class="max-w-6xl mx-auto">
      <!-- Hero Section -->
      <div class="bg-slate-50 rounded-2xl p-12 mb-12 text-center">
        <h1 class="text-5xl font-bold text-slate-900 mb-4">Welcome to StudyFlow Oradea</h1>
        <p class="text-xl text-slate-600 max-w-2xl mx-auto">
          Find your perfect study space in Oradea. From quiet cafes to modern libraries,
          StudyFlow helps you discover ideal locations based on unique Vibe Tags.
        </p>
      </div>

      <!-- Benefits Grid -->
      <h2 class="text-2xl font-semibold text-slate-900 mb-4">Main Features</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center hover:shadow transition cursor-pointer" @click="goToExplore">
          <div class="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="bi bi-geo-alt text-indigo-600 text-2xl"></i>
          </div>
          <h3 class="text-xl font-semibold text-slate-900 mb-2">Locate</h3>
          <p class="text-slate-600">Find the perfect cafes and libraries for studying in Oradea.</p>
        </div>

        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center hover:shadow transition cursor-pointer" @click="goToExplore">
          <div class="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="bi bi-funnel text-indigo-600 text-2xl"></i>
          </div>
          <h3 class="text-xl font-semibold text-slate-900 mb-2">Filter</h3>
          <p class="text-slate-600">Choose by vibe or noise level to find your ideal environment.</p>
        </div>

        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center hover:shadow transition cursor-pointer" @click="goToExplore">
          <div class="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="bi bi-heart text-indigo-600 text-2xl"></i>
          </div>
          <h3 class="text-xl font-semibold text-slate-900 mb-2">Save</h3>
          <p class="text-slate-600">Keep your favorite spots for quick access later.</p>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { useRouter } from 'vue-router'
import DashboardLayout from '../components/layout/DashboardLayout.vue'
const router = useRouter()
const goToExplore = () => { router.push('/explore') }
</script>





