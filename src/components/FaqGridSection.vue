<script setup>
import { RouterLink } from 'vue-router'
import {
  Globe,
  UserCheck,
  FileCheck2,
  MapPin,
  ShieldCheck,
  Clock,
  ArrowRight,
  HelpCircle
} from 'lucide-vue-next'
import { faqs } from '@/data/siteData'
import { useConsultationModal } from '@/composables/useConsultationModal'

const { openModal } = useConsultationModal()

const iconMap = {
  globe: Globe,
  userCheck: UserCheck,
  fileCheck: FileCheck2,
  mapPin: MapPin,
  shield: ShieldCheck,
  clock: Clock
}
</script>

<template>
  <section
    class="py-16 sm:py-20 bg-gradient-to-b from-[#F7FAFD] via-white to-[#ECF5FB] border-t border-b border-[#00BDE0]/20 text-[#0A3366] relative overflow-hidden"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-8">
      <!-- Header -->
      <div class="text-center max-w-3xl mx-auto mb-12">
        <span
          class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E0F7FA] text-[#0A3366] text-xs font-bold uppercase tracking-wider mb-3"
        >
          <HelpCircle class="w-3.5 h-3.5 text-[#00BDE0]" />
          <span>FAQs &amp; Guidance</span>
        </span>
        <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366] tracking-tight">
          Common Questions from Visa Applicants
        </h2>
        <p class="text-sm sm:text-base text-[#566593] mt-3 leading-relaxed">
          Planning to work, study, or travel abroad is an important decision. Here are clear,
          transparent answers about our advisory process, documentation, and destinations.
        </p>
      </div>

      <!-- 6-Card Static Grid (Sunny Skies Style) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="faq in faqs"
          :key="faq.question"
          class="bg-white rounded-3xl p-7 border border-[#E0F7FA] shadow-card hover:shadow-card-hover transition flex flex-col justify-between"
        >
          <div>
            <div class="flex items-start gap-3.5 mb-4">
              <div
                :class="[
                  'w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0',
                  faq.iconClass
                ]"
              >
                <component :is="iconMap[faq.icon]" class="w-5 h-5" />
              </div>
              <h3 class="text-base sm:text-lg font-bold font-heading text-[#0A3366] leading-snug pt-0.5">
                {{ faq.question }}
              </h3>
            </div>

            <p class="text-xs sm:text-sm text-[#566593] leading-relaxed">
              {{ faq.answer }}
            </p>
          </div>

          <div class="pt-4 mt-5 border-t border-gray-100">
            <button
              v-if="faq.action === 'modal'"
              type="button"
              @click="openModal()"
              class="inline-flex items-center gap-1.5 text-xs font-bold text-[#00BDE0] hover:text-[#0A3366] transition cursor-pointer"
            >
              <span>{{ faq.linkText }}</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </button>
            <RouterLink
              v-else
              :to="faq.linkTo"
              class="inline-flex items-center gap-1.5 text-xs font-bold text-[#00BDE0] hover:text-[#0A3366] transition"
            >
              <span>{{ faq.linkText }}</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Bottom Slim Dark Navy Bar -->
      <div
        class="mt-10 rounded-2xl bg-[#031B4E] text-white px-6 py-4 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div class="flex items-center gap-3 text-center sm:text-left">
          <span
            class="w-9 h-9 rounded-xl bg-white/10 text-[#FFB800] flex items-center justify-center shrink-0"
          >
            <ShieldCheck class="w-5 h-5" />
          </span>
          <p class="text-xs sm:text-sm text-white/90">
            <strong class="text-white">Still have questions about eligibility or timelines?</strong>
            Visit our office at Kohinoor Plaza, Faisalabad or chat with an advisor today.
          </p>
        </div>

        <button
          type="button"
          @click="openModal()"
          class="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00BDE0] hover:bg-[#00A5C4] text-white text-xs sm:text-sm font-bold transition cursor-pointer"
        >
          <span>Ask an Advisor</span>
          <ArrowRight class="w-4 h-4" />
        </button>
      </div>
    </div>
  </section>
</template>
