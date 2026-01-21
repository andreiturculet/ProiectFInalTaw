<template>
  <div class="flex flex-col items-center justify-center py-16 px-4 text-center">
    <div
      class="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6"
    >
      <i :class="['text-4xl text-slate-400 dark:text-slate-600', icon]"></i>
    </div>
    <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-2">
      {{ title }}
    </h3>
    <p class="text-slate-600 dark:text-slate-400 max-w-md mb-6">{{ message }}</p>
    <BaseButton v-if="actionLabel" variant="primary" @click="$emit('action')">
      {{ actionLabel }}
    </BaseButton>
  </div>
</template>

<script setup>
import BaseButton from './BaseButton.vue'

defineProps({
  icon: {
    type: String,
    default: 'bi bi-search'
  },
  title: {
    type: String,
    default: 'No results found'
  },
  message: {
    type: String,
    default: 'Try modifying your filters or search terms.'
  },
  actionLabel: {
    type: String,
    default: ''
  }
})

defineEmits(['action'])
</script>

