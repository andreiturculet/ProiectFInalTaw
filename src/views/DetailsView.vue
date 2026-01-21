<template>
  <DashboardLayout>
    <div v-if="location" class="max-w-7xl mx-auto">
      <!-- Image Header -->
      <div class="relative h-96 rounded-2xl overflow-hidden mb-8 shadow-md">
        <img
          :src="location.image || location.imageURL"
          :alt="location.name"
          class="w-full h-full object-cover"
        />
        <div class="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/70 to-transparent">
          <h1 class="text-4xl font-bold text-white mb-2">{{ location.name }}</h1>
          <div class="flex items-center text-white/90">
            <i class="bi bi-geo-alt mr-2"></i>
            <span>{{ location.address }}</span>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-6">
          <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 class="text-2xl font-semibold text-slate-900 mb-4">About</h2>
            <p class="text-slate-600 leading-relaxed">{{ location.description }}</p>
          </div>

          <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 class="text-2xl font-semibold text-slate-900 mb-4">Vibe Check</h2>
            <VibeCheck
              :noise-level="location.noiseLevel"
              :occupancy="location.occupancy"
              :lighting="location.lighting || 75"
            />
          </div>
        </div>

        <!-- Sidebar -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-24">
            <div class="flex items-center justify-between mb-6">
              <div class="flex items-center">
                <i class="bi bi-star-fill text-amber-500 text-2xl mr-2"></i>
                <span class="text-3xl font-bold text-slate-900">{{ location.rating }}</span>
              </div>
              <span
                :class="[
                  'px-3 py-1 rounded-full text-sm font-medium',
                  location.isOpen
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                ]"
              >
                {{ location.isOpen ? 'Open' : 'Closed' }}
              </span>
            </div>

            <div class="space-y-4 mb-6">
              <div>
                <div class="text-sm text-slate-600 mb-1">Hours</div>
                <div class="font-medium text-slate-900">{{ location.hours }}</div>
              </div>
            </div>

            <div class="space-y-3">
              <BaseButton
                variant="primary"
                size="lg"
                class="w-full"
                :icon="isFavorite ? 'bi bi-heart-fill' : 'bi bi-heart'"
                @click="handleToggleFavorite"
              >
                {{ isFavorite ? 'Remove from Favorites' : 'Add to Favorites' }}
              </BaseButton>

              <BaseButton
                variant="outline"
                size="lg"
                class="w-full"
                icon="bi bi-geo-alt"
                @click.prevent=""
              >
                Open in Google Maps
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useLocationStore } from '../stores/locationStore'
import { useFavoriteStore } from '../stores/favoriteStore'
import DashboardLayout from '../components/layout/DashboardLayout.vue'
import VibeCheck from '../components/VibeCheck.vue'
import BaseButton from '../components/BaseButton.vue'

const route = useRoute()
const locationStore = useLocationStore()
const favoriteStore = useFavoriteStore()

const location = computed(() => locationStore.getById(route.params.id))
const isFavorite = computed(() => favoriteStore.isFavorite(route.params.id))

const handleToggleFavorite = () => {
  favoriteStore.toggleFavorite(route.params.id)
}
</script>

