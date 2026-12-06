<script setup>
import { reactive, ref, computed } from 'vue'
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
  ExternalLink
} from 'lucide-vue-next'
import SocialIcon from '@/components/SocialIcon.vue'
import { company } from '@/data/siteData'

const form = reactive({
  name: '',
  phone: '',
  email: '',
  service: '',
  country: '',
  profile: '',
  message: '',
  consent: true
})

const submitted = ref(false)
const errorMsg = ref('')

const whatsappUrl = computed(() => {
  const parts = [
    'Hello Transit Consultancy Services!',
    form.name ? `Name: ${form.name}` : null,
    form.service ? `Service: ${form.service}` : null,
    form.country ? `Country: ${form.country}` : null,
    form.message ? `Message: ${form.message}` : null
  ].filter(Boolean)
  return `${company.whatsappHref}?text=${encodeURIComponent(parts.join(' | '))}`
})

function handleSubmit() {
  if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.service.trim() || !form.country.trim()) {
    errorMsg.value = 'Please fill in all required fields marked with *.'
    return
  }
  if (!form.consent) {
    errorMsg.value = 'Please agree to let Transit Consultancy contact you regarding your inquiry.'
    return
  }
  errorMsg.value = ''
  submitted.value = true
}
</script>

<template>
  <div>
    <!-- Page Hero -->
    <section class="py-14 sm:py-18 bg-gradient-to-b from-[#F8FBFE] via-[#ECF5FB] to-white border-b border-gray-100">
      <div class="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-4">
        <span
          class="inline-block px-4 py-1.5 rounded-full bg-white border border-[#CCF2F9] text-xs font-bold uppercase tracking-wider text-[#0A3366]"
        >
          Transit Consultancy Services
        </span>
        <h1 class="text-3xl sm:text-5xl font-bold font-heading text-[#0A3366]">
          Connect With Our <span class="text-[#00BDE0]">Consultancy Team</span>
        </h1>
        <p class="text-sm sm:text-base text-[#566593] max-w-2xl mx-auto">
          Planning to work, study, or travel abroad? Share your requirements with our Faisalabad
          team, and we will guide you on options, documentation, and visa pathways.
        </p>
      </div>

      <!-- 4 Quick-Contact Cards -->
      <div class="max-w-7xl mx-auto px-4 sm:px-8 mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <a
          :href="company.phoneHref"
          class="bg-white rounded-3xl p-6 border border-[#CCF2F9] shadow-card hover:shadow-card-hover transition flex items-center gap-4"
        >
          <div class="w-12 h-12 rounded-2xl bg-cyan-50 text-[#00BDE0] flex items-center justify-center shrink-0">
            <Phone class="w-5 h-5" />
          </div>
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#566593]">Direct Phone</div>
            <div class="text-sm font-bold text-[#0A3366]">{{ company.phoneDisplay }}</div>
          </div>
        </a>

        <a
          :href="company.emailHref"
          class="bg-white rounded-3xl p-6 border border-[#CCF2F9] shadow-card hover:shadow-card-hover transition flex items-center gap-4"
        >
          <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Mail class="w-5 h-5" />
          </div>
          <div class="min-w-0">
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#566593]">Email Us</div>
            <div class="text-sm font-bold text-[#0A3366] truncate">{{ company.email }}</div>
          </div>
        </a>

        <a
          :href="company.mapsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-white rounded-3xl p-6 border border-[#CCF2F9] shadow-card hover:shadow-card-hover transition flex items-center gap-4"
        >
          <div class="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
            <MapPin class="w-5 h-5" />
          </div>
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#566593]">Office Address</div>
            <div class="text-sm font-bold text-[#0A3366]">{{ company.shortAddress }}</div>
          </div>
        </a>

        <a
          :href="company.whatsappHref"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-white rounded-3xl p-6 border border-emerald-200 shadow-card hover:shadow-card-hover transition flex items-center gap-4"
        >
          <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <MessageCircle class="w-5 h-5" />
          </div>
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-[#566593]">Instant Chat</div>
            <div class="text-sm font-bold text-emerald-700">WhatsApp Us Now</div>
          </div>
        </a>
      </div>
    </section>

    <!-- Main Contact Form & Office Details -->
    <section class="py-16 sm:py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <!-- Left Form -->
        <div class="lg:col-span-7 bg-[#F8FBFE] rounded-3xl p-6 sm:p-10 border border-[#CCF2F9] shadow-card">
          <div class="mb-6">
            <span class="text-xs font-bold uppercase tracking-widest text-[#00BDE0]">
              Send a Message
            </span>
            <h2 class="text-2xl sm:text-3xl font-bold font-heading text-[#0A3366] mt-1">
              Let’s Start Your Global Journey
            </h2>
            <p class="text-sm text-[#566593] mt-1">
              Complete the form or reach out by phone or WhatsApp. Our team responds within 24 hours.
            </p>
          </div>

          <div v-if="submitted" class="bg-white rounded-2xl p-8 border border-[#CCF2F9] text-center space-y-4">
            <CheckCircle2 class="w-12 h-12 text-emerald-500 mx-auto" />
            <h3 class="text-xl font-bold font-heading text-[#0A3366]">
              Thank You, {{ form.name }}!
            </h3>
            <p class="text-sm text-[#566593]">
              Your inquiry for <strong>{{ form.service }}</strong> ({{ form.country }}) has been
              received. Our team will reach out to <strong>{{ form.phone }}</strong> shortly.
            </p>
            <button
              type="button"
              @click="submitted = false"
              class="px-5 py-2.5 rounded-full bg-[#00BDE0] text-white text-xs font-bold cursor-pointer"
            >
              Send Another Message
            </button>
          </div>

          <form v-else @submit.prevent="handleSubmit" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-[#0A3366] mb-1">Full Name *</label>
                <input
                  v-model="form.name"
                  type="text"
                  placeholder="Your full name"
                  class="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0A3366] mb-1">Phone Number *</label>
                <input
                  v-model="form.phone"
                  type="tel"
                  placeholder="+92 300 1234567"
                  class="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-[#0A3366] mb-1">Email Address *</label>
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="you@example.com"
                  class="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0A3366] mb-1">
                  Service of Interest *
                </label>
                <select
                  v-model="form.service"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                >
                  <option value="" disabled>Select a service pathway...</option>
                  <option value="Work Permit Guidance">Work Permit Guidance</option>
                  <option value="Study Visa & University Admissions">Study Visa &amp; University Admissions</option>
                  <option value="Visit / Tourist Visa Consultancy">Visit / Tourist Visa Consultancy</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-[#0A3366] mb-1">
                  Preferred Country *
                </label>
                <input
                  v-model="form.country"
                  type="text"
                  placeholder="e.g. Canada, Finland, Turkey"
                  class="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0A3366] mb-1">
                  Applicant Profile (Optional)
                </label>
                <select
                  v-model="form.profile"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                >
                  <option value="">Select profile...</option>
                  <option value="Student / Academic">Student / Academic</option>
                  <option value="Working Professional / Skilled">Working Professional / Skilled</option>
                  <option value="Business / Family Traveler">Business / Family Traveler</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-[#0A3366] mb-1">
                Your Message / Case Details
              </label>
              <textarea
                v-model="form.message"
                rows="4"
                placeholder="Tell us about your qualifications, experience, or travel plans..."
                class="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
              ></textarea>
            </div>

            <label class="flex items-start gap-2.5 text-xs text-[#566593] cursor-pointer">
              <input
                v-model="form.consent"
                type="checkbox"
                class="mt-0.5 accent-[#00BDE0]"
              />
              <span>I agree that Transit Consultancy may contact me regarding my inquiry.</span>
            </label>

            <p v-if="errorMsg" class="text-xs font-semibold text-rose-600">{{ errorMsg }}</p>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                class="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#00BDE0] hover:bg-[#00A5C4] text-white font-bold text-sm shadow-md shadow-[#00BDE0]/25 transition cursor-pointer"
              >
                <Send class="w-4 h-4" />
                <span>Send Message</span>
              </button>

              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm shadow-md transition"
              >
                <MessageCircle class="w-4 h-4" />
                <span>Chat On WhatsApp</span>
              </a>
            </div>
          </form>
        </div>

        <!-- Right Info & Hours -->
        <div class="lg:col-span-5 space-y-6">
          <div class="rounded-3xl p-7 bg-[#031B4E] text-white shadow-xl space-y-5">
            <h3 class="text-xl font-bold font-heading text-[#00BDE0]">Contact Information</h3>

            <div class="space-y-4 text-sm">
              <div class="flex items-start gap-3">
                <Phone class="w-5 h-5 text-[#00BDE0] shrink-0 mt-0.5" />
                <div>
                  <div class="text-xs text-white/60">Phone / WhatsApp</div>
                  <a :href="company.phoneHref" class="font-bold hover:text-[#00BDE0]">
                    {{ company.phoneDisplay }}
                  </a>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <Mail class="w-5 h-5 text-[#FFB800] shrink-0 mt-0.5" />
                <div>
                  <div class="text-xs text-white/60">Email Address</div>
                  <a :href="company.emailHref" class="font-semibold hover:text-[#00BDE0] break-all">
                    {{ company.email }}
                  </a>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <MapPin class="w-5 h-5 text-[#00BDE0] shrink-0 mt-0.5" />
                <div>
                  <div class="text-xs text-white/60">Faisalabad Office</div>
                  <p class="font-medium">{{ company.address }}</p>
                  <a
                    :href="company.mapsUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 text-xs font-bold text-[#FFB800] hover:underline mt-1"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink class="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div class="rounded-3xl p-7 bg-white border border-[#CCF2F9] shadow-card space-y-4">
            <div class="flex items-center gap-2.5">
              <Clock class="w-5 h-5 text-[#00BDE0]" />
              <h3 class="text-lg font-bold font-heading text-[#0A3366]">Business Hours</h3>
            </div>

            <div class="space-y-2 text-sm">
              <div class="flex items-center justify-between py-2 border-b border-gray-100">
                <span class="font-medium text-[#566593]">Monday to Saturday</span>
                <span class="font-bold text-[#0A3366]">11:00 AM – 8:00 PM</span>
              </div>
              <div class="flex items-center justify-between py-2">
                <span class="font-medium text-[#566593]">Sunday</span>
                <span class="font-bold text-rose-500">Closed</span>
              </div>
            </div>

            <div class="pt-2">
              <div class="text-xs font-bold uppercase tracking-wider text-[#566593] mb-2">
                Follow Transit Consultancy
              </div>
              <div class="flex flex-wrap gap-2">
                <a
                  v-for="s in company.socials"
                  :key="s.key"
                  :href="s.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F8FBFE] border border-[#CCF2F9] text-xs font-bold text-[#0A3366] hover:bg-[#00BDE0] hover:border-[#00BDE0] hover:text-white transition"
                >
                  <SocialIcon :name="s.key" size-class="w-3.5 h-3.5" />
                  <span>{{ s.name }}</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Embedded Map Card -->
          <div class="rounded-3xl overflow-hidden border border-[#CCF2F9] shadow-card bg-white">
            <iframe
              title="Transit Consultancy Services Office Map"
              src="https://maps.google.com/maps?q=Kohinoor%20Plaza%20Faisalabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
              class="w-full h-56 border-0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
