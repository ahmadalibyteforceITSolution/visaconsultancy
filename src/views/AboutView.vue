<script setup>
import { RouterLink } from 'vue-router'
import { Target, Eye, Globe, Star, Calendar, ArrowRight } from 'lucide-vue-next'
import StatsAndBadgesBand from '@/components/StatsAndBadgesBand.vue'
import FinalCtaBand from '@/components/FinalCtaBand.vue'
import { globalRegions, whyChooseUs, testimonials } from '@/data/siteData'
import { useConsultationModal } from '@/composables/useConsultationModal'

const { openModal } = useConsultationModal()
</script>

<template>
  <div>
    <!-- Page Hero -->
    <section class="py-14 sm:py-20 bg-gradient-to-b from-[#F8FBFE] via-[#ECF5FB] to-white border-b border-gray-100">
      <div class="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-5">
        <span
          class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#CCF2F9] text-xs font-bold text-[#0A3366] shadow-xs"
        >
          <Globe class="w-3.5 h-3.5 text-[#00BDE0]" />
          <span>About Transit Consultancy Services (SMC-Private Limited)</span>
        </span>

        <h1 class="text-3xl sm:text-5xl font-bold font-heading text-[#0A3366] tracking-tight leading-tight">
          Trusted Visa Consultancy in <span class="text-[#00BDE0]">Faisalabad</span>
        </h1>

        <p class="text-sm sm:text-base text-[#566593] max-w-3xl mx-auto leading-relaxed">
          Transit Consultancy Services helps students, professionals, families, and travelers
          explore international opportunities through structured guidance for work permits, study
          visas, and visit visas. We take the time to understand your qualifications, experience,
          and goals so your international journey is clear, organized, and realistic.
        </p>

        <div class="pt-2">
          <button
            type="button"
            @click="openModal()"
            class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#00BDE0] hover:bg-[#00A5C4] text-white font-bold text-sm shadow-lg shadow-[#00BDE0]/25 transition cursor-pointer"
          >
            <Calendar class="w-4 h-4" />
            <span>Schedule Profile Assessment</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Stats & Trust Badges -->
    <StatsAndBadgesBand />

    <!-- Mission & Vision Cards -->
    <section class="py-16 sm:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="rounded-3xl p-8 bg-[#F8FBFE] border border-[#CCF2F9] shadow-card space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-[#E0F7FA] text-[#00BDE0] flex items-center justify-center">
              <Target class="w-6 h-6" />
            </div>
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-[#00BDE0]">Our Mission</span>
              <h2 class="text-xl sm:text-2xl font-bold font-heading text-[#0A3366]">
                Making International Opportunities Easier to Navigate
              </h2>
            </div>
          </div>
          <p class="text-sm text-[#566593] leading-relaxed">
            Our mission is to provide professional, transparent, and personalized consultancy
            services to individuals pursuing international careers, higher education, or travel. We
            simplify complex documentation and application stages so every client knows exactly what
            is required.
          </p>
        </div>

        <div class="rounded-3xl p-8 bg-[#FFFBEB]/60 border border-amber-200 shadow-card space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Eye class="w-6 h-6" />
            </div>
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-amber-700">Our Vision</span>
              <h2 class="text-xl sm:text-2xl font-bold font-heading text-[#0A3366]">
                Building a Trusted Bridge to Global Opportunities
              </h2>
            </div>
          </div>
          <p class="text-sm text-[#566593] leading-relaxed">
            Our vision is to be Pakistan’s most dependable consultancy partner—recognized for honest
            assessments, thorough file preparation, and up-to-date advisory across Europe, North
            America, Central Asia, and the Middle East.
          </p>
        </div>
      </div>
    </section>

    <!-- Global Reach Section -->
    <section class="py-16 sm:py-20 bg-[#F6FAFC] border-y border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <span class="text-xs font-bold uppercase tracking-widest text-[#00BDE0]">
            Global Reach
          </span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366] mt-2">
            Regions &amp; Destinations We Cover
          </h2>
          <p class="text-sm text-[#566593] mt-2">
            Guidance across 45+ destinations tailored to your employment, study, or travel goals.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <RouterLink
            v-for="item in globalRegions"
            :key="item.region"
            to="/destinations"
            class="group bg-white rounded-3xl p-7 border border-[#E0F7FA] shadow-card hover:shadow-card-hover transition space-y-3 block"
          >
            <span
              class="inline-block text-xs font-bold px-3 py-1 rounded-full bg-[#E0F7FA] text-[#0A3366]"
            >
              {{ item.count }}
            </span>
            <h3 class="text-xl font-bold font-heading text-[#0A3366] group-hover:text-[#00BDE0] transition">
              {{ item.region }}
            </h3>
            <p class="text-xs font-semibold text-[#00BDE0]">{{ item.countries }}</p>
            <p class="text-sm text-[#566593] leading-relaxed">{{ item.description }}</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Why Transit Consultancy 6 Cards -->
    <section class="py-16 sm:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <span class="text-xs font-bold uppercase tracking-widest text-[#00BDE0]">
            Why Transit Consultancy?
          </span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366] mt-2">
            Professional Guidance for Your International Journey
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in whyChooseUs"
            :key="item.number"
            class="bg-[#F8FBFE] rounded-3xl p-6 border border-[#CCF2F9] shadow-card space-y-2.5"
          >
            <div class="flex items-center justify-between">
              <span class="text-2xl font-extrabold font-heading text-[#00BDE0]">
                {{ item.number }}
              </span>
              <span class="text-[11px] font-bold px-3 py-1 rounded-full bg-white border border-[#CCF2F9] text-[#0A3366]">
                {{ item.badge }}
              </span>
            </div>
            <h3 class="text-lg font-bold font-heading text-[#0A3366]">{{ item.title }}</h3>
            <p class="text-sm text-[#566593] leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="py-16 bg-[#F6FAFC] border-t border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="text-center max-w-2xl mx-auto mb-10">
          <h2 class="text-3xl font-bold font-heading text-[#0A3366]">Client Testimonials</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="review in testimonials"
            :key="review.name"
            class="bg-white rounded-3xl p-6 border border-[#ECF5FB] shadow-card space-y-4"
          >
            <div class="flex items-center gap-1">
              <Star v-for="n in 5" :key="n" class="w-4 h-4 fill-[#FFB800] text-[#FFB800]" />
            </div>
            <p class="text-sm text-[#566593] italic">"{{ review.quote }}"</p>
            <div class="pt-3 border-t border-gray-100 flex items-center justify-between">
              <div>
                <div class="text-sm font-bold text-[#0A3366]">{{ review.name }}</div>
                <div class="text-xs text-[#566593]">{{ review.role }}</div>
              </div>
              <ArrowRight class="w-4 h-4 text-[#00BDE0]" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <FinalCtaBand />
  </div>
</template>
