<script setup>
import { Calendar, Phone, Check } from 'lucide-vue-next'
import { company, guaranteeChecklist } from '@/data/siteData'
import { useConsultationModal } from '@/composables/useConsultationModal'

const { openModal } = useConsultationModal()
</script>

<template>
  <section class="py-10 px-4 sm:px-8 bg-white">
    <div class="max-w-7xl mx-auto">
      <div
        class="rounded-3xl bg-gradient-to-br from-[#031B4E] via-[#0A3366] to-[#06295A] text-white p-8 sm:p-12 shadow-xl relative overflow-hidden"
      >
        <div
          class="absolute -right-12 -top-12 w-72 h-72 bg-[#00BDE0]/15 rounded-full blur-3xl pointer-events-none"
        ></div>

        <div class="grid lg:grid-cols-12 gap-8 items-center relative z-10">
          <!-- Left Copy -->
          <div class="lg:col-span-6 space-y-5">
            <span
              class="inline-block px-4 py-1 rounded-full bg-[#FFB800] text-[#031B4E] text-xs font-extrabold tracking-wide"
            >
              Why Clients Trust Us
            </span>

            <h2 class="text-3xl sm:text-4xl font-bold font-heading tracking-tight leading-tight">
              The Gold Standard in Visa &amp; Travel Guidance
            </h2>

            <p class="text-sm sm:text-base text-white/80 leading-relaxed">
              Located at
              <span class="text-[#00BDE0] font-semibold">Kohinoor Plaza, Faisalabad</span>.
              Helping students, skilled professionals, and travelers across Pakistan navigate
              <span class="text-[#00BDE0] font-semibold">Work Permits</span>,
              <span class="text-[#FFB800] font-semibold">Study Visas</span>, and
              <span class="text-[#00BDE0] font-semibold">Visit Visas</span> with clarity and care.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                @click="openModal()"
                class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00BDE0] hover:bg-[#00A5C4] text-white text-sm font-bold shadow-lg shadow-[#00BDE0]/30 transition cursor-pointer"
              >
                <Calendar class="w-4 h-4" />
                <span>Schedule Free Assessment</span>
              </button>

              <a
                :href="company.phoneHref"
                class="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 hover:border-[#00BDE0] bg-white/5 text-white text-sm font-semibold transition"
              >
                <Phone class="w-4 h-4 text-[#00BDE0]" />
                <span>Call {{ company.phoneDisplay }}</span>
              </a>
            </div>
          </div>

          <!-- Right Guarantee Box -->
          <div class="lg:col-span-6">
            <div
              class="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-6 sm:p-7 space-y-4"
            >
              <div class="text-xs font-extrabold uppercase tracking-wider text-[#FFB800]">
                OUR CONSULTANCY GUARANTEE:
              </div>

              <ul class="space-y-3">
                <li
                  v-for="(item, idx) in guaranteeChecklist"
                  :key="idx"
                  class="flex items-start gap-3 text-sm text-white/90"
                >
                  <span
                    class="w-5 h-5 rounded-full bg-[#00BDE0]/20 text-[#00BDE0] flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <Check class="w-3.5 h-3.5" />
                  </span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
