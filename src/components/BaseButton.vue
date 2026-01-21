<template>
  <button
    :class="[
      'inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium',
      buttonClasses
    ]"
    :type="type"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <i v-if="icon" :class="['mr-2', icon]"></i>
    <slot></slot>
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'outline', 'ghost'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  icon: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: 'button'
  }
})

defineEmits(['click'])

const buttonClasses = computed(() => {
  const variants = {
    primary: 'bg-indigo-600 text-white',
    secondary: 'bg-slate-600 text-white',
    outline: 'border border-indigo-600 text-indigo-600 bg-white',
    ghost: 'text-indigo-600 bg-white'
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  }

  return `${variants[props.variant]} ${sizes[props.size]}`
})
</script>
