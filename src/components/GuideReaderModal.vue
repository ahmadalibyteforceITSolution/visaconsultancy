<script setup>
import { X, Clock, Calendar, BookOpen } from 'lucide-vue-next'
import { assetUrl } from '@/utils/assetUrl'
import { useGuideModal } from '@/composables/useGuideModal'
import { useConsultationModal } from '@/composables/useConsultationModal'

const { state, closeGuide } = useGuideModal()
const { openModal } = useConsultationModal()

function inquireFromGuide() {
  const category = state.guide?.category || ''
  closeGuide()
  openModal({ service: category.includes('Study') ? 'Study Visa & Admissions' : category.includes('Visit') ? 'Visit / Tourist Visa' : 'Work Permit Guidance' })
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="state.isOpen && state.guide"
      @click.self="closeGuide"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
    >
      <div
        class="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#CCF2F9] overflow-hidden my-8"
      >
        <!-- Top Image -->
        <div class="relative h-52 sm:h-64 bg-[#ECF5FB]">
          <img
            :src="assetUrl(state.guide.image)"
            :alt="state.guide.title"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#031B4E]/80 via-[#031B4E]/20 to-transparent"></div>

          <button
            type="button"
            @click="closeGuide"
            aria-label="Close guide"
            class="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-[#0A3366] hover:bg-white flex items-center justify-center shadow transition cursor-pointer"
          >
            <X class="w-5 h-5" />
          </button>

          <div class="absolute bottom-4 left-6 right-6 text-white">
            <div class="flex items-center gap-3 mb-2">
              <span class="px-3 py-1 rounded-full bg-[#00BDE0] text-white text-xs font-bold">
                {{ state.guide.category }}
              </span>
              <span class="inline-flex items-center gap-1 text-xs text-white/90">
                <Clock class="w-3.5 h-3.5" />
                {{ state.guide.readTime }}
              </span>
            </div>
            <h3 class="text-xl sm:text-2xl font-bold font-heading leading-snug">
              {{ state.guide.title }}
            </h3>
          </div>
        </div>

        <!-- Article Body -->
        <div class="p-6 sm:p-8 space-y-4 max-h-[60vh] overflow-y-auto">
          <p class="text-sm font-semibold text-[#0A3366] bg-[#F8FBFE] border border-[#CCF2F9] rounded-2xl p-4">
            {{ state.guide.summary }}
          </p>

          <div class="space-y-3 text-sm text-[#566593] leading-relaxed">
            <p v-for="(paragraph, i) in state.guide.sections" :key="i">
              {{ paragraph }}
            </p>
          </div>

          <div class="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <div class="inline-flex items-center gap-2 text-xs font-semibold text-[#0A3366]">
              <BookOpen class="w-4 h-4 text-[#00BDE0]" />
              <span>Need personalized advice on this topic?</span>
            </div>

            <button
              type="button"
              @click="inquireFromGuide"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00BDE0] hover:bg-[#00A5C4] text-white text-xs sm:text-sm font-bold shadow transition cursor-pointer"
            >
              <Calendar class="w-4 h-4" />
              <span>Book Consultation</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
