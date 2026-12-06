<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Briefcase,
  GraduationCap,
  Plane,
  FileCheck2,
  ArrowRight,
  Sparkles,
  Star,
  BookOpen,
  Clock
} from 'lucide-vue-next'
import HeroSection from '@/components/HeroSection.vue'
import QuickInquiryBar from '@/components/QuickInquiryBar.vue'
import StatsAndBadgesBand from '@/components/StatsAndBadgesBand.vue'
import CountryPathwaysSection from '@/components/CountryPathwaysSection.vue'
import GoldStandardBanner from '@/components/GoldStandardBanner.vue'
import FaqGridSection from '@/components/FaqGridSection.vue'
import FinalCtaBand from '@/components/FinalCtaBand.vue'
import { assetUrl } from '@/utils/assetUrl'
import { corePillars, processSteps, testimonials, guides } from '@/data/siteData'
import { useConsultationModal } from '@/composables/useConsultationModal'
import { useGuideModal } from '@/composables/useGuideModal'

const { openModal } = useConsultationModal()
const { openGuide } = useGuideModal()
const selectedPathwayTab = ref('work')

const pillarIcons = {
  briefcase: Briefcase,
  graduation: GraduationCap,
  plane: Plane,
  fileCheck: FileCheck2
}

function handlePillarAction(target) {
  if (target === 'modal') {
    openModal()
    return
  }
  selectedPathwayTab.value = target
  const el = document.getElementById('pathways')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div>
    <!-- 1. Hero Section -->
    <HeroSection />

    <!-- 2. Floating Quick Inquiry Bar -->
    <QuickInquiryBar />

    <!-- 3. Dark Navy Stats + Navy-to-Sky Trust Badges Band -->
    <StatsAndBadgesBand />

    <!-- 4. Four Core Pillars (Sunny Skies 4-Column Pillar Cards) -->
    <section class="py-16 sm:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <span
            class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E0F7FA] text-[#0A3366] text-xs font-bold mb-3"
          >
            <Sparkles class="w-3.5 h-3.5 text-[#00BDE0]" />
            <span>What Sets Transit Consultancy Apart</span>
          </span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366] tracking-tight">
            Trusted Visa Standards for Your Global Mobility &amp; Success
          </h2>
          <p class="text-sm sm:text-base text-[#566593] mt-3 leading-relaxed">
            Every case is thoughtfully guided around four core pillars—combining
            <strong class="text-[#0A3366]">accurate documentation standards</strong> with
            <RouterLink to="/services" class="text-[#00BDE0] font-semibold hover:underline">
              personalized visa advisory
            </RouterLink>
            for students, skilled workers, and travelers.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="pillar in corePillars"
            :key="pillar.title"
            class="bg-white rounded-3xl p-6 border border-[#ECF5FB] shadow-card hover:shadow-card-hover transition flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center justify-between gap-2 mb-5">
                <div
                  :class="[
                    'w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0',
                    pillar.iconBg
                  ]"
                >
                  <component :is="pillarIcons[pillar.icon]" class="w-6 h-6" />
                </div>
                <span :class="['text-[11px] font-bold px-3 py-1 rounded-full border', pillar.tagBg]">
                  {{ pillar.tag }}
                </span>
              </div>

              <h3 class="text-lg font-bold font-heading text-[#0A3366] mb-2.5 leading-snug">
                {{ pillar.title }}
              </h3>
              <p class="text-xs sm:text-sm text-[#566593] leading-relaxed">
                {{ pillar.description }}
              </p>
            </div>

            <div class="pt-5 mt-5 border-t border-gray-100">
              <button
                type="button"
                @click="handlePillarAction(pillar.tabTarget)"
                class="w-full inline-flex items-center justify-between text-xs sm:text-sm font-bold text-[#0A3366] hover:text-[#00BDE0] transition cursor-pointer"
              >
                <span>{{ pillar.linkLabel }}</span>
                <ArrowRight :class="['w-4 h-4', pillar.accentText]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Interactive Tabbed Country Pathways -->
    <CountryPathwaysSection :initial-tab="selectedPathwayTab" />

    <!-- 6. Dark Navy Split "Gold Standard" Guarantee Banner -->
    <GoldStandardBanner />

    <!-- 7. Our 5-Step Process -->
    <section class="py-16 sm:py-20 bg-[#F6FAFC] border-y border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <span
            class="inline-block px-4 py-1.5 rounded-full bg-[#E0F7FA] text-[#0A3366] text-xs font-bold uppercase tracking-wider mb-3"
          >
            Our Process
          </span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366] tracking-tight">
            From Consultation to Your Next Step
          </h2>
          <p class="text-sm sm:text-base text-[#566593] mt-3">
            A clear, five-step process designed to help you understand your options and move
            forward with confidence.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          <div
            v-for="item in processSteps"
            :key="item.step"
            class="bg-white rounded-3xl p-6 border border-[#E0F7FA] shadow-card flex flex-col justify-between"
          >
            <div>
              <div
                class="w-11 h-11 rounded-2xl bg-[#ECF5FB] text-[#00BDE0] font-heading font-bold text-lg flex items-center justify-center mb-4 border border-[#CCF2F9]"
              >
                {{ item.step }}
              </div>
              <h3 class="text-base font-bold font-heading text-[#0A3366] tracking-wide mb-2">
                {{ item.title }}
              </h3>
              <p class="text-xs sm:text-sm text-[#566593] leading-relaxed">
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. Client Reviews (Sunny Skies 3-Card Testimonials) -->
    <section class="py-16 sm:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <span class="text-xs font-bold uppercase tracking-widest text-[#00BDE0]">
            Client Stories
          </span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366] mt-2">
            Trusted by Applicants Across Pakistan
          </h2>
          <p class="text-sm sm:text-base text-[#566593] mt-2">
            Hear why students, skilled professionals, and families trust Transit Consultancy with
            their international plans.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="review in testimonials"
            :key="review.name"
            class="bg-white rounded-3xl p-7 border border-[#ECF5FB] shadow-card flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-1 mb-4">
                <Star
                  v-for="n in 5"
                  :key="n"
                  class="w-4 h-4 fill-[#FFB800] text-[#FFB800]"
                />
              </div>
              <p class="text-sm text-[#566593] italic leading-relaxed">
                "{{ review.quote }}"
              </p>
            </div>

            <div class="flex items-center gap-3 pt-5 mt-6 border-t border-gray-100">
              <div
                :class="[
                  'w-10 h-10 rounded-full font-bold text-xs flex items-center justify-center shrink-0',
                  review.avatarBg
                ]"
              >
                {{ review.initials }}
              </div>
              <div>
                <div class="text-sm font-bold text-[#0A3366]">{{ review.name }}</div>
                <div class="text-xs text-[#566593]">{{ review.role }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. Visa Guides & Insights Preview (Sunny Skies Blog Section Style) -->
    <section class="py-16 sm:py-20 bg-[#F6FAFC] border-t border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-[#00BDE0]">
              Visa Guides &amp; Travel Insights
            </span>
            <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366] mt-2">
              Latest Visa Guides &amp; Advisory Tips
            </h2>
            <p class="text-sm sm:text-base text-[#566593] mt-2 max-w-2xl">
              Explore practical checklists and guides covering work permits, university admissions,
              bank statements, and consular interview preparation.
            </p>
          </div>

          <RouterLink
            to="/news"
            class="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#CCF2F9] text-sm font-bold text-[#0A3366] hover:border-[#00BDE0] hover:text-[#00BDE0] shadow-xs transition"
          >
            <BookOpen class="w-4 h-4 text-[#00BDE0]" />
            <span>Explore All Guides</span>
          </RouterLink>
        </div>

        <!-- 5 Category Pill Links (Sunny Skies Blog Category Row) -->
        <div class="flex flex-wrap items-center gap-2.5 mb-8">
          <RouterLink
            v-for="cat in ['Work Permits', 'Study Visas', 'Visit Visas', 'Documentation', 'Interview Prep']"
            :key="cat"
            :to="`/news?category=${encodeURIComponent(cat)}`"
            class="px-4 py-2 rounded-full bg-white border border-[#CCF2F9] text-xs font-bold text-[#0A3366] hover:bg-[#00BDE0] hover:text-white hover:border-[#00BDE0] shadow-xs transition"
          >
            {{ cat }}
          </RouterLink>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article
            v-for="guide in guides.slice(0, 3)"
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
                <h3
                  class="text-lg font-bold font-heading text-[#0A3366] group-hover:text-[#00BDE0] transition leading-snug mb-2"
                >
                  {{ guide.title }}
                </h3>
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

    <!-- 10. 6-Card Static FAQ Grid -->
    <FaqGridSection />

    <!-- 11. Final Dark Navy CTA Band -->
    <FinalCtaBand />
  </div>
</template>
