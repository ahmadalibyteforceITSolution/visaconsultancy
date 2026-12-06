<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { ArrowUp, Calendar, MessageCircle, Phone } from 'lucide-vue-next'
import { company } from '@/data/siteData'
import { useConsultationModal } from '@/composables/useConsultationModal'

const { openModal } = useConsultationModal()
const showScrollTop = ref(false)

function onScroll() {
  showScrollTop.value = window.scrollY > 300
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <!-- Desktop Bottom-Right Floating Pill Stack (Sunny Skies Signature) -->
  <div class="hidden sm:flex fixed bottom-6 right-6 z-40 items-center gap-2.5">
    <button
      v-if="showScrollTop"
      type="button"
      @click="scrollToTop"
      aria-label="Scroll to top"
      class="w-10 h-10 rounded-full bg-white text-[#0A3366] border border-[#CCF2F9] shadow-lg hover:border-[#00BDE0] hover:text-[#00BDE0] flex items-center justify-center transition cursor-pointer"
    >
      <ArrowUp class="w-4 h-4" />
    </button>

    <button
      type="button"
      @click="openModal()"
      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#0A3366] border border-[#CCF2F9] shadow-lg hover:border-[#00BDE0] text-xs font-bold transition cursor-pointer"
    >
      <Calendar class="w-4 h-4 text-[#00BDE0]" />
      <span>Book Appointment</span>
    </button>

    <a
      :href="company.whatsappHref"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg text-xs font-bold transition"
    >
      <MessageCircle class="w-4 h-4" />
      <span>WhatsApp</span>
    </a>

    <a
      :href="company.phoneHref"
      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#031B4E] hover:bg-[#0A3366] text-white shadow-lg border border-white/10 text-xs font-bold transition"
    >
      <Phone class="w-3.5 h-3.5 text-[#00BDE0]" />
      <span>{{ company.phoneDisplay }}</span>
    </a>
  </div>

  <!-- Mobile Bottom Sticky Bar -->
  <div
    class="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#CCF2F9] px-3 py-2 grid grid-cols-3 gap-2 shadow-lg"
  >
    <a
      :href="company.phoneHref"
      class="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#031B4E] text-white text-xs font-bold"
    >
      <Phone class="w-3.5 h-3.5 text-[#00BDE0]" />
      <span>Call</span>
    </a>

    <a
      :href="company.whatsappHref"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-bold"
    >
      <MessageCircle class="w-3.5 h-3.5" />
      <span>WhatsApp</span>
    </a>

    <button
      type="button"
      @click="openModal()"
      class="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#00BDE0] text-white text-xs font-bold cursor-pointer"
    >
      <Calendar class="w-3.5 h-3.5" />
      <span>Book</span>
    </button>
  </div>
</template>
