<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { BookOpen, Clock, ArrowRight } from 'lucide-vue-next'
import FaqGridSection from '@/components/FaqGridSection.vue'
import { assetUrl } from '@/utils/assetUrl'
import { guides } from '@/data/siteData'
import { useGuideModal } from '@/composables/useGuideModal'

const route = useRoute()
const { openGuide } = useGuideModal()
const selectedCategory = ref(
  typeof route.query.category === 'string' && route.query.category ? route.query.category : 'All'
)

watch(
  () => route.query.category,
  (val) => {
    selectedCategory.value = typeof val === 'string' && val ? val : 'All'
  }
)

const categories = computed(() => ['All', ...new Set(guides.map((g) => g.category))])

const filteredGuides = computed(() => {
  if (selectedCategory.value === 'All') return guides
  return guides.filter((g) => g.category === selectedCategory.value)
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
          <BookOpen class="w-3.5 h-3.5 text-[#00BDE0]" />
          <span>News &amp; Advisory Guides</span>
        </span>
        <h1 class="text-3xl sm:text-5xl font-bold font-heading text-[#0A3366]">
          Study Abroad, Work Permit &amp; <span class="text-[#00BDE0]">Travel Guides</span>
        </h1>
        <p class="text-sm sm:text-base text-[#566593] max-w-2xl mx-auto">
          Explore helpful checklists, documentation tips, and practical insights for your
          international study, work, and visit visa journey.
        </p>
      </div>
    </section>

    <!-- Guides Grid with Category Filter Pills -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            @click="selectedCategory = cat"
            :class="[
              'px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer',
              selectedCategory === cat
                ? 'bg-[#00BDE0] text-white border-[#00BDE0] shadow-sm'
                : 'bg-[#F8FBFE] text-[#0A3366] border-[#CCF2F9] hover:border-[#00BDE0]'
            ]"
          >
            {{ cat }}
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article
            v-for="guide in filteredGuides"
            :key="guide.id"
            @click="openGuide(guide)"
            class="group bg-white rounded-3xl overflow-hidden border border-[#E0F7FA] shadow-card hover:shadow-card-hover transition cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div class="relative h-48 overflow-hidden bg-[#ECF5FB]">
                <img
                  :src="assetUrl(guide.image)"
                  :alt="guide.title"
                  class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span
                  :class="[
                    'absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-xs font-bold shadow-xs',
                    guide.badgeClass
                  ]"
                >
                  {{ guide.category }}
                </span>
              </div>

              <div class="p-6">
                <div class="inline-flex items-center gap-1.5 text-xs text-[#566593] mb-2">
                  <Clock class="w-3.5 h-3.5 text-[#00BDE0]" />
                  <span>{{ guide.readTime }}</span>
                </div>
                <h2
                  class="text-lg font-bold font-heading text-[#0A3366] group-hover:text-[#00BDE0] transition leading-snug mb-2"
                >
                  {{ guide.title }}
                </h2>
                <p class="text-xs sm:text-sm text-[#566593] leading-relaxed">
                  {{ guide.summary }}
                </p>
              </div>
            </div>

            <div class="px-6 pb-6 pt-2 flex items-center justify-between text-xs font-bold text-[#00BDE0]">
              <span>Read Full Guide</span>
              <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </article>
        </div>
      </div>
    </section>

    <FaqGridSection />
  </div>
</template>
