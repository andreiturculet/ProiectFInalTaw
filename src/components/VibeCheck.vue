<template>
  <div class="space-y-6">
    <h3 class="text-xl font-semibold text-slate-900 dark:text-white">Vibe Check</h3>

    <!-- Noise Level -->
    <div>
      <div class="flex justify-between items-center mb-2">
        <div class="flex items-center space-x-2">
          <i class="bi bi-volume-up text-slate-700 dark:text-slate-300"></i>
          <span class="font-medium text-slate-900 dark:text-white">Noise Level</span>
        </div>
        <span class="text-sm font-medium" :class="noiseColorClass">{{ noiseLevel }}/10</span>
      </div>
      <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
        <div
          class="h-3 rounded-full transition-all duration-500"
          :class="noiseBarColor"
          :style="{ width: `${(noiseLevel / 10) * 100}%` }"
        ></div>
      </div>
      <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">{{ noiseDescription }}</p>
    </div>

    <!-- Occupancy -->
    <div>
      <div class="flex justify-between items-center mb-2">
        <div class="flex items-center space-x-2">
          <i class="bi bi-people text-slate-700 dark:text-slate-300"></i>
          <span class="font-medium text-slate-900 dark:text-white">Occupancy</span>
        </div>
        <span class="text-sm font-medium" :class="occupancyColorClass">{{ occupancy }}/10</span>
      </div>
      <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
        <div
          class="h-3 rounded-full transition-all duration-500"
          :class="occupancyBarColor"
          :style="{ width: `${(occupancy / 10) * 100}%` }"
        ></div>
      </div>
      <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">{{ occupancyDescription }}</p>
    </div>

    <!-- Lighting -->
    <div>
      <div class="flex justify-between items-center mb-2">
        <div class="flex items-center space-x-2">
          <i class="bi bi-brightness-high text-slate-700 dark:text-slate-300"></i>
          <span class="font-medium text-slate-900 dark:text-white">Lighting</span>
        </div>
        <span class="text-sm font-medium text-slate-600 dark:text-slate-400">{{ lighting }}%</span>
      </div>
      <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
        <div
          class="bg-amber-500 h-3 rounded-full transition-all duration-500"
          :style="{ width: `${lighting}%` }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  noiseLevel: {
    type: Number,
    required: true,
    validator: (value) => value >= 0 && value <= 10
  },
  occupancy: {
    type: Number,
    required: true,
    validator: (value) => value >= 0 && value <= 10
  },
  lighting: {
    type: Number,
    required: true,
    validator: (value) => value >= 0 && value <= 100
  }
})

const noiseColorClass = computed(() => {
  if (props.noiseLevel <= 3) return 'text-green-600 dark:text-green-400'
  if (props.noiseLevel <= 6) return 'text-yellow-600 dark:text-yellow-400'
  return 'text-red-600 dark:text-red-400'
})

const noiseBarColor = computed(() => {
  if (props.noiseLevel <= 3) return 'bg-green-500'
  if (props.noiseLevel <= 6) return 'bg-yellow-500'
  return 'bg-red-500'
})

const noiseDescription = computed(() => {
  if (props.noiseLevel <= 2) return 'Very quiet - perfect for concentration'
  if (props.noiseLevel <= 4) return 'Quiet - good for studying'
  if (props.noiseLevel <= 6) return 'Moderate - background noise'
  if (props.noiseLevel <= 8) return 'Noisy - difficult to concentrate'
  return 'Very noisy - not recommended for studying'
})

const occupancyColorClass = computed(() => {
  if (props.occupancy <= 3) return 'text-green-600 dark:text-green-400'
  if (props.occupancy <= 6) return 'text-yellow-600 dark:text-yellow-400'
  return 'text-red-600 dark:text-red-400'
})

const occupancyBarColor = computed(() => {
  if (props.occupancy <= 3) return 'bg-green-500'
  if (props.occupancy <= 6) return 'bg-yellow-500'
  return 'bg-red-500'
})

const occupancyDescription = computed(() => {
  if (props.occupancy <= 3) return 'Very empty - many seats available'
  if (props.occupancy <= 5) return 'Moderate - some seats available'
  if (props.occupancy <= 7) return 'Busy - few seats available'
  return 'Very busy - probably full'
})
</script>

