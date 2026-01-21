<template>
  <DashboardLayout>
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold text-slate-900 dark:text-white mb-8">Frequently Asked Questions</h1>
      <div class="space-y-4">
        <div
          v-for="(faq, index) in faqs"
          :key="index"
          class="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6"
        >
          <h3 class="text-xl font-semibold text-slate-900 dark:text-white mb-2">
            {{ faq.question }}
          </h3>
          <p class="text-slate-600 dark:text-slate-400 leading-relaxed">{{ faq.answer }}</p>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref } from 'vue'
import DashboardLayout from '../components/layout/DashboardLayout.vue'

const faqs = ref([
  {
    question: 'How do I find the perfect study place?',
    answer:
      'Use the search bar and vibe filters to find locations. You can filter by noise level, amenities, and atmosphere to find places that match your study preferences.'
  },
  {
    question: 'What are vibe tags?',
    answer:
      'Vibe tags are descriptive labels that help you quickly identify locations that match your study style. Examples include "Quiet", "Café", "WiFi", "Natural Light" and many others.'
  },
  {
    question: 'How is noise level measured?',
    answer:
      'Noise level is rated on a scale of 1-10, where 1 is extremely quiet (library environment) and 10 is very noisy (busy café). This helps you choose environments that match your concentration needs.'
  },
  {
    question: 'Can I save my favorite locations?',
    answer:
      'Yes! Click the heart icon on any location card or on the details page to add it to favorites. You can access all your favorites from the Favorites page.'
  },
  {
    question: 'How do I get directions to a location?',
    answer:
      'On the details page of any location, click the "Open in Google Maps" button. This will open the location in Google Maps with directions.'
  }
])
</script>

