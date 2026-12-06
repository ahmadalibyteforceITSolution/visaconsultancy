<script setup>
import { RouterLink } from 'vue-router'
import { Calendar, Phone, Sparkles } from 'lucide-vue-next'
import { company } from '@/data/siteData'
import { useConsultationModal } from '@/composables/useConsultationModal'

const { openModal } = useConsultationModal()
</script>

<template>
  <section class="py-16 sm:py-20 bg-[#031B4E] text-white relative overflow-hidden">
    <div
      class="absolute -right-10 -bottom-10 w-96 h-96 bg-[#00BDE0]/10 rounded-full blur-3xl pointer-events-none"
    ></div>

    <div class="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-6 relative z-10">
      <div
        class="inline-flex items-center gap-2 bg-[#00BDE0]/20 border border-[#00BDE0]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#00BDE0]"
      >
        <Sparkles class="w-3.5 h-3.5 text-amber-300" />
        <span>45+ Countries • Mon–Sat: 11:00 AM – 8:00 PM • Faisalabad, Pakistan</span>
      </div>

      <h2 class="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight leading-tight">
        Ready to Start Your Global Journey?
      </h2>

      <p class="text-sm sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed">
        Speak directly with our advisors at Kohinoor Plaza, Faisalabad. Explore our
        <RouterLink to="/services" class="text-[#00BDE0] font-semibold hover:underline">
          Work, Study &amp; Visit Visa pathways </RouterLink
        >, check
        <RouterLink to="/destinations" class="text-[#00BDE0] font-semibold hover:underline">
          eligible destinations </RouterLink
        >, or
        <RouterLink to="/contact" class="text-[#00BDE0] font-semibold hover:underline">
          contact us
        </RouterLink>
        to schedule a personalized profile evaluation.
      </p>

      <div class="flex flex-wrap items-center justify-center gap-4 pt-2">
        <button
          type="button"
          @click="openModal()"
          class="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#00BDE0] hover:bg-[#00A5C4] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#00BDE0]/30 transition cursor-pointer"
        >
          <Calendar class="w-4 h-4" />
          <span>Book Your Consultation Now</span>
        </button>

        <a
          :href="company.phoneHref"
          class="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FFB800] hover:bg-amber-400 text-[#031B4E] font-bold text-sm sm:text-base shadow-lg transition"
        >
          <Phone class="w-4 h-4" />
          <span>Call Now: {{ company.phoneDisplay }}</span>
        </a>
      </div>
    </div>
  </section>
</template>
