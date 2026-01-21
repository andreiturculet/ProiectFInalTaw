<template>
  <DashboardLayout>
    <div>
      <h1 class="text-3xl font-bold text-slate-900 mb-6">Explore Locations</h1>

      <!-- Vibe Filters -->
      <div class="mb-6">
        <h2 class="text-xl font-semibold text-slate-900 mb-4">Filter by Vibe</h2>
        <div class="flex flex-wrap gap-2">
          <VibeBadge
            v-for="vibe in availableVibes"
            :key="vibe"
            :vibe="vibe"
            :label="vibe"
            :is-active="selectedVibes.includes(vibe)"
            @toggle="handleVibeToggle"
          />
        </div>
      </div>

      <!-- Locations Grid -->
      <div v-if="filteredLocations.length === 0" class="text-center py-12">
        <i class="bi bi-search text-6xl text-slate-400 mb-4"></i>
        <p class="text-slate-600">No locations found</p>
      </div>

      <div
        v-else
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <LocationCard
          v-for="location in filteredLocations"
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
import { computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useLocationStore } from '../stores/locationStore'
import { useFavoriteStore } from '../stores/favoriteStore'
import { useFilterStore } from '../stores/filterStore'
import DashboardLayout from '../components/layout/DashboardLayout.vue'
import LocationCard from '../components/LocationCard.vue'
import VibeBadge from '../components/VibeBadge.vue'

const router = useRouter()
const locationStore = useLocationStore()
const favoriteStore = useFavoriteStore()
const filterStore = useFilterStore()

const selectedVibes = computed(() => filterStore.selectedVibes)
const availableVibes = computed(() => filterStore.availableVibes)
const searchQuery = computed(() => filterStore.searchQuery)
const showOpenOnly = computed(() => filterStore.showOpenOnly)
const showCafes = computed(() => filterStore.showCafes)
const showLibraries = computed(() => filterStore.showLibraries)

// Computed Properties (5+)
const filteredLocations = computed(() => {
  let places = locationStore.allLocations

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    places = places.filter(
      (place) =>
        place.name.toLowerCase().includes(query) ||
        place.description.toLowerCase().includes(query) ||
        place.address.toLowerCase().includes(query) ||
        place.vibeTags?.some((tag) => tag.toLowerCase().includes(query))
    )
  }

  // Vibe filter
  if (selectedVibes.value.length > 0) {
    places = places.filter((place) =>
      selectedVibes.value.some((vibe) =>
        place.vibeTags?.some((tag) => tag.toLowerCase().includes(vibe.toLowerCase()))
      )
    )
  }

  // Open only filter
  if (showOpenOnly.value) {
    places = places.filter((place) => place.isOpen)
  }

  // Type filters
  if (showCafes.value) {
    places = places.filter((place) => 
      place.type?.toLowerCase() === 'cafÃ©' || 
      place.type?.toLowerCase() === 'cafe' ||
      place.type?.toLowerCase() === 'coffee'
    )
  }

  if (showLibraries.value) {
    places = places.filter((place) => 
      place.type?.toLowerCase() === 'library' || 
      place.type?.toLowerCase() === 'biblioteca'
    )
  }

  return places
})

const favoriteCount = computed(() => favoriteStore.favoritesCount)
const totalLocations = computed(() => locationStore.allLocations.length)

// Watchers (3+)
watch(
  () => searchQuery.value,
  () => {
    // Update results automatically when search changes
  }
)

watch(
  () => favoriteStore.favorites,
  () => {
    favoriteStore.saveToLocalStorage()
  },
  { deep: true }
)

const handleVibeToggle = (vibe) => {
  filterStore.toggleVibe(vibe)
}

const handleToggleFavorite = (id) => {
  favoriteStore.toggleFavorite(id)
}

const goToDetails = (id) => {
  router.push(`/location/${id}`)
}
</script>


