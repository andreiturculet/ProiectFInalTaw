<template>
  <button
    :class="[
      'inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium',
      isActive
        ? 'bg-indigo-600 text-white'
        : 'bg-slate-100 text-slate-700'
    ]"
    @click="$emit('toggle', vibe)"
  >
    <i v-if="icon" :class="['mr-1.5', icon]"></i>
    {{ label }}
  </button>
</template>

<script setup>
defineProps({
  vibe: {
    type: String,
    required: true
  },
  label: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: false
  }
})

defineEmits(['toggle'])
</script>
