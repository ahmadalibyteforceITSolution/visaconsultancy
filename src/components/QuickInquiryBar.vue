<script setup>
import { reactive, ref } from 'vue'
import { MessageSquare, Send, CheckCircle2 } from 'lucide-vue-next'

const form = reactive({
  name: '',
  phone: '',
  category: '',
  country: ''
})

const submitted = ref(false)
const errorMsg = ref('')

function handleSubmit() {
  if (!form.name.trim() || !form.phone.trim() || !form.category.trim()) {
    errorMsg.value = 'Please fill in your name, phone/WhatsApp, and visa category.'
    return
  }
  errorMsg.value = ''
  submitted.value = true
}

function resetForm() {
  form.name = ''
  form.phone = ''
  form.category = ''
  form.country = ''
  submitted.value = false
}
</script>

<template>
  <section class="relative z-20 -mt-8 pb-10 px-4 sm:px-8">
    <div class="max-w-6xl mx-auto">
      <div
        class="bg-white rounded-3xl shadow-card border border-[#CCF2F9] p-5 sm:p-7"
      >
        <!-- Header Row -->
        <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div class="flex items-center gap-3">
            <div
              class="w-11 h-11 rounded-2xl bg-[#E0F7FA] text-[#00BDE0] flex items-center justify-center shrink-0"
            >
              <MessageSquare class="w-5 h-5" />
            </div>
            <div>
              <h2 class="text-base sm:text-lg font-bold text-[#0A3366] font-heading">
                Send Us a Quick Inquiry — Fast Response Within 24 Hours
              </h2>
              <p class="text-xs text-[#566593]">
                Ask about Work Permits, Study Visas, or Visit Visas from our Faisalabad advisors in seconds.
              </p>
            </div>
          </div>

          <div
            class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold"
          >
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Accepting New Applications</span>
          </div>
        </div>

        <!-- Confirmation State -->
        <div
          v-if="submitted"
          class="bg-[#F8FBFE] border border-[#CCF2F9] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4"
        >
          <div class="flex items-center gap-3">
            <CheckCircle2 class="w-6 h-6 text-emerald-500 shrink-0" />
            <div>
              <div class="text-sm font-bold text-[#0A3366]">
                Thank you, {{ form.name }}! Your quick inquiry has been received.
              </div>
              <div class="text-xs text-[#566593]">
                An advisor will call or WhatsApp you at {{ form.phone }} regarding
                <strong>{{ form.category }}</strong
                ><span v-if="form.country"> ({{ form.country }})</span>.
              </div>
            </div>
          </div>
          <button
            type="button"
            @click="resetForm"
            class="px-4 py-2 rounded-full bg-white border border-[#CCF2F9] text-xs font-bold text-[#0A3366] hover:border-[#00BDE0] cursor-pointer"
          >
            Send Another
          </button>
        </div>

        <!-- Horizontal 4-Input + Button Form -->
        <form v-else @submit.prevent="handleSubmit" class="space-y-2.5">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
            <div class="lg:col-span-3">
              <label class="block text-[10px] font-bold uppercase tracking-wider text-[#0A3366] mb-1">
                Full Name *
              </label>
              <input
                v-model="form.name"
                type="text"
                placeholder="Your full name"
                class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] placeholder:text-gray-400 focus:outline-none focus:border-[#00BDE0] focus:bg-white transition"
              />
            </div>

            <div class="lg:col-span-3">
              <label class="block text-[10px] font-bold uppercase tracking-wider text-[#0A3366] mb-1">
                Phone / WhatsApp *
              </label>
              <input
                v-model="form.phone"
                type="tel"
                placeholder="+92 300 1234567"
                class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] placeholder:text-gray-400 focus:outline-none focus:border-[#00BDE0] focus:bg-white transition"
              />
            </div>

            <div class="lg:col-span-2">
              <label class="block text-[10px] font-bold uppercase tracking-wider text-[#0A3366] mb-1">
                Visa Category *
              </label>
              <select
                v-model="form.category"
                class="w-full px-3 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0] focus:bg-white transition"
              >
                <option value="" disabled>Select visa...</option>
                <option value="Work Permit">Work Permit</option>
                <option value="Study Visa">Study Visa</option>
                <option value="Visit Visa">Visit Visa</option>
              </select>
            </div>

            <div class="lg:col-span-2">
              <label class="block text-[10px] font-bold uppercase tracking-wider text-[#0A3366] mb-1">
                Target Country
              </label>
              <input
                v-model="form.country"
                type="text"
                placeholder="e.g. Canada, Finland"
                class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] placeholder:text-gray-400 focus:outline-none focus:border-[#00BDE0] focus:bg-white transition"
              />
            </div>

            <div class="lg:col-span-2">
              <button
                type="submit"
                class="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#00BDE0] hover:bg-[#00A5C4] text-white font-bold text-sm shadow-md shadow-[#00BDE0]/25 transition cursor-pointer"
              >
                <Send class="w-4 h-4" />
                <span>Send</span>
              </button>
            </div>
          </div>

          <p v-if="errorMsg" class="text-xs font-medium text-rose-600">
            {{ errorMsg }}
          </p>
        </form>
      </div>
    </div>
  </section>
</template>
