<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Globe } from 'lucide-vue-next'
import CountryPathwaysSection from '@/components/CountryPathwaysSection.vue'
import FinalCtaBand from '@/components/FinalCtaBand.vue'

const route = useRoute()

const initialTab = computed(() => {
  const q = route.query.tab
  if (q === 'study' || q === 'visit' || q === 'work') return q
  return 'work'
})
</script>

<template>
  <div>
    <!-- Page Hero -->
    <section class="py-14 sm:py-18 bg-gradient-to-b from-[#F8FBFE] via-[#ECF5FB] to-white border-b border-gray-100">
      <div class="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-4">
        <span
          class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-[#CCF2F9] text-xs font-bold uppercase tracking-wider text-[#0A3366]"
        >
          <Globe class="w-3.5 h-3.5 text-[#00BDE0]" />
          <span>Global Destinations</span>
        </span>
        <h1 class="text-3xl sm:text-5xl font-bold font-heading text-[#0A3366]">
          One Consultancy. <span class="text-[#00BDE0]">Multiple Possibilities.</span>
        </h1>
        <p class="text-sm sm:text-base text-[#566593] max-w-2xl mx-auto">
          Explore selected international destinations for work permits, university admissions, and
          tourist travel. Filter by visa type or search by country below.
        </p>
      </div>
    </section>

    <CountryPathwaysSection :initial-tab="initialTab" :show-search="true" />

    <FinalCtaBand />
  </div>
</template>
