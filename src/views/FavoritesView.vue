<template>
  <DashboardLayout>
    <div>
      <h1 class="text-3xl font-bold text-slate-900 dark:text-white mb-8">Favorite</h1>

      <div v-if="favoriteLocations.length === 0" class="text-center py-12">
        <i class="bi bi-heart text-6xl text-slate-300 dark:text-slate-600 mb-4"></i>
        <p class="text-slate-600 dark:text-slate-400">You don't have any favorites yet</p>
      </div>

      <div v-else>
        <p class="text-slate-600 dark:text-slate-400 mb-6">
          You have {{ favoriteCount }} saved location{{ favoriteCount !== 1 ? 's' : '' }}
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <LocationCard
            v-for="location in favoriteLocations"
            :key="location.id"
            :place="location"
            @click="goToDetails(location.id)"
            @toggle-favorite="handleToggleFavorite"
          />
        </div>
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

const favoriteLocations = computed(() => {
  return favoriteStore.allFavorites
    .map((id) => locationStore.getById(id))
    .filter((location) => location !== undefined)
})

const favoriteCount = computed(() => favoriteStore.favoritesCount)

const handleToggleFavorite = (id) => {
  favoriteStore.toggleFavorite(id)
}

const goToDetails = (id) => {
  router.push(`/location/${id}`)
}
</script>

