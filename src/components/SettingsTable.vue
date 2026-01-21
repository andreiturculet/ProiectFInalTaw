<template>
  <div class="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
    <table class="w-full">
      <thead class="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            class="px-6 py-4 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider"
          >
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
        <tr
          v-for="row in rows"
          :key="row.id"
          class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
        >
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="flex items-center">
              <i :class="['text-xl mr-3', row.icon, `text-${row.iconColor || 'indigo'}-600`]"></i>
              <div>
                <div class="text-sm font-medium text-slate-900 dark:text-white">
                  {{ row.name }}
                </div>
                <div class="text-sm text-slate-500 dark:text-slate-400">{{ row.description }}</div>
              </div>
            </div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span
              v-if="row.value"
              class="text-sm text-slate-900 dark:text-white font-medium"
            >
              {{ row.value }}
            </span>
            <span v-else class="text-sm text-slate-400 dark:text-slate-500">-</span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-right">
            <slot name="action" :row="row">
              <button
                v-if="row.type === 'toggle'"
                :class="[
                  'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2',
                  row.enabled ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'
                ]"
                @click="$emit('toggle', row.id)"
              >
                <span
                  :class="[
                    'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                    row.enabled ? 'translate-x-6' : 'translate-x-1'
                  ]"
                ></span>
              </button>
              <select
                v-else-if="row.type === 'select'"
                :value="row.value"
                class="rounded-lg border-slate-300 dark:bg-slate-800 dark:border-slate-600 dark:text-white text-sm focus:border-indigo-500 focus:ring-indigo-500"
                @change="$emit('change', row.id, $event.target.value)"
              >
                <option v-for="option in row.options" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  columns: {
    type: Array,
    required: true
  },
  rows: {
    type: Array,
    required: true
  }
})

defineEmits(['toggle', 'change'])
</script>

