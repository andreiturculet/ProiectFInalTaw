<template>
  <DashboardLayout>
    <div>
      <h1 class="text-3xl font-bold text-slate-900 mb-8">Map</h1>

      <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mb-6">
        <p class="text-slate-600">
          Map view will be available soon.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <LocationCard
          v-for="location in totalLocations"
          :key="location.id"
          :place="location"
          @click="goToDetails(location.id)"
          @toggle-favorite="handleToggleFavorite"
        />
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useLocationStore } from '../stores/locationStore'
import { useFavoriteStore } from '../stores/favoriteStore'
import DashboardLayout from '../components/layout/DashboardLayout.vue'
import LocationCard from '../components/LocationCard.vue'

const router = useRouter()
const locationStore = useLocationStore()
const favoriteStore = useFavoriteStore()

const totalLocations = computed(() => locationStore.allLocations)

const handleToggleFavorite = (id) => {
  favoriteStore.toggleFavorite(id)
}

const goToDetails = (id) => {
  router.push(`/location/${id}`)
}
</script>

