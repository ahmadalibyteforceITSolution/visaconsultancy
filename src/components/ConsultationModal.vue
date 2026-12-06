<script setup>
import { reactive, ref, watch, computed } from 'vue'
import { X, Calendar, MessageCircle, CheckCircle2, ArrowRight } from 'lucide-vue-next'
import { company } from '@/data/siteData'
import { useConsultationModal } from '@/composables/useConsultationModal'

const { state, closeModal } = useConsultationModal()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  country: '',
  service: '',
  message: ''
})

const submitted = ref(false)
const errorMsg = ref('')

watch(
  () => state.isOpen,
  (isOpen) => {
    if (isOpen) {
      form.country = state.country || ''
      form.service = state.service || ''
      submitted.value = false
      errorMsg.value = ''
    }
  }
)

const whatsappPrefillUrl = computed(() => {
  const parts = [
    'Hello Transit Consultancy Services!',
    form.name ? `Name: ${form.name}` : null,
    form.service ? `Service: ${form.service}` : null,
    form.country ? `Target Country: ${form.country}` : null,
    form.message ? `Details: ${form.message}` : null
  ].filter(Boolean)
  return `${company.whatsappHref}?text=${encodeURIComponent(parts.join(' | '))}`
})

function handleSubmit() {
  if (!form.name.trim() || !form.phone.trim() || !form.service.trim()) {
    errorMsg.value = 'Please fill in your full name, phone/WhatsApp number, and service category.'
    return
  }
  errorMsg.value = ''
  submitted.value = true
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="state.isOpen"
      @click.self="closeModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
    >
      <div
        class="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#CCF2F9] overflow-hidden my-8"
      >
        <!-- Header -->
        <div
          class="bg-gradient-to-r from-[#031B4E] via-[#0A3366] to-[#0284C7] px-6 py-5 text-white flex items-center justify-between gap-4"
        >
          <div class="flex items-center gap-3">
            <div
              class="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0"
            >
              <Calendar class="w-5 h-5 text-[#FFB800]" />
            </div>
            <div>
              <h3 class="text-lg sm:text-xl font-bold font-heading leading-tight">
                {{ state.country ? `${state.country} Consultation` : 'Book a Free Visa Consultation' }}
              </h3>
              <p class="text-xs text-cyan-100 mt-0.5">
                Transit Consultancy Services • Kohinoor Plaza, Faisalabad
              </p>
            </div>
          </div>

          <button
            type="button"
            @click="closeModal"
            aria-label="Close modal"
            class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition cursor-pointer"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <!-- Body -->
        <div class="p-6 sm:p-7">
          <div v-if="submitted" class="text-center py-6 space-y-4">
            <div
              class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto"
            >
              <CheckCircle2 class="w-9 h-9" />
            </div>
            <h4 class="text-xl font-bold font-heading text-[#0A3366]">
              Consultation Request Received!
            </h4>
            <p class="text-sm text-[#566593] max-w-md mx-auto leading-relaxed">
              Thank you, <strong class="text-[#0A3366]">{{ form.name }}</strong>. Our Faisalabad
              visa advisory team will contact you at <strong>{{ form.phone }}</strong> within 24
              hours regarding <strong>{{ form.service }}</strong
              ><span v-if="form.country"> for <strong>{{ form.country }}</strong></span>.
            </p>
            <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                :href="whatsappPrefillUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold transition"
              >
                <MessageCircle class="w-4 h-4" />
                <span>Send Details on WhatsApp Now</span>
              </a>
              <button
                type="button"
                @click="closeModal"
                class="px-5 py-2.5 rounded-full bg-[#ECF5FB] text-[#0A3366] text-xs sm:text-sm font-bold hover:bg-[#E0F7FA] transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>

          <form v-else @submit.prevent="handleSubmit" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-[#0A3366] mb-1">Full Name *</label>
                <input
                  v-model="form.name"
                  type="text"
                  placeholder="Enter your full name"
                  class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0] focus:bg-white"
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-[#0A3366] mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  v-model="form.phone"
                  type="tel"
                  placeholder="+92 300 1234567"
                  class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0] focus:bg-white"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-[#0A3366] mb-1">Email Address</label>
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="you@example.com"
                  class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0] focus:bg-white"
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-[#0A3366] mb-1">
                  Service Category *
                </label>
                <select
                  v-model="form.service"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0] focus:bg-white"
                >
                  <option value="" disabled>Select visa category...</option>
                  <option value="Work Permit Guidance">Work Permit Guidance</option>
                  <option value="Study Visa & Admissions">Study Visa &amp; Admissions</option>
                  <option value="Visit / Tourist Visa">Visit / Tourist Visa</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-[#0A3366] mb-1">Target Country</label>
              <input
                v-model="form.country"
                type="text"
                placeholder="e.g. Canada, Sweden, Finland, Saudi Arabia"
                class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0] focus:bg-white"
              />
            </div>

            <div>
              <label class="block text-xs font-bold text-[#0A3366] mb-1">
                Your Message / Background
              </label>
              <textarea
                v-model="form.message"
                rows="3"
                placeholder="Share your education, work experience, or travel goals..."
                class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0] focus:bg-white"
              ></textarea>
            </div>

            <p v-if="errorMsg" class="text-xs font-semibold text-rose-600">
              {{ errorMsg }}
            </p>

            <div class="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                type="submit"
                class="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#00BDE0] hover:bg-[#00A5C4] text-white font-bold text-sm shadow-md shadow-[#00BDE0]/25 transition cursor-pointer"
              >
                <span>Submit Inquiry</span>
                <ArrowRight class="w-4 h-4" />
              </button>

              <a
                :href="whatsappPrefillUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm transition"
              >
                <MessageCircle class="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  </Teleport>
</template>
