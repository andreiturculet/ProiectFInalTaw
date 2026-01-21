yarn<template>
  <div
    class="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer"
    @click="$emit('click')"
  >
    <div class="relative h-48 overflow-hidden">
      <img
        :src="place.image || place.imageURL"
        :alt="place.name"
        class="w-full h-full object-cover"
      />
      <div class="absolute top-3 right-3">
        <button
          class="text-2xl drop-shadow-lg"
          @click.stop="$emit('toggle-favorite', place.id)"
        >
          <i :class="isFavorite ? 'bi bi-heart-fill text-red-500' : 'bi bi-heart text-white'"></i>
        </button>
      </div>
      <div
        v-if="!place.isOpen"
        class="absolute top-3 left-3 px-2 py-1 bg-slate-900 text-white text-xs rounded"
      >
        Closed
      </div>
    </div>

    <div class="p-4">
      <div class="flex items-start justify-between mb-2">
        <h3 class="text-lg font-semibold text-slate-900">{{ place.name }}</h3>
        <div class="flex items-center text-amber-500">
          <i class="bi bi-star-fill mr-1"></i>
          <span class="text-sm font-medium">{{ place.rating }}</span>
        </div>
      </div>

      <p class="text-sm text-slate-600 mb-3 line-clamp-2">
        {{ place.description }}
      </p>

      <div class="flex flex-wrap gap-2 mb-3">
        <span
          v-for="tag in place.vibeTags.slice(0, 3)"
          :key="tag"
          class="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs rounded"
        >
          {{ tag }}
        </span>
        <span
          v-if="place.vibeTags.length > 3"
          class="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded"
        >
          +{{ place.vibeTags.length - 3 }}
        </span>
      </div>

      <div class="flex items-center justify-between text-xs text-slate-500">
        <div class="flex items-center">
          <i class="bi bi-geo-alt mr-1"></i>
          <span class="truncate max-w-[150px]">{{ place.address }}</span>
        </div>
        <div class="flex items-center">
          <i class="bi bi-volume-up mr-1"></i>
          <span>{{ place.noiseLevel }}/10</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useFavoriteStore } from '../stores/favoriteStore'

const props = defineProps({
  place: {
    type: Object,
    required: true
  }
})

defineEmits(['click', 'toggle-favorite'])

const favoriteStore = useFavoriteStore()
const isFavorite = computed(() => favoriteStore.isFavorite(props.place.id))
</script>

