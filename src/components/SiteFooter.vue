<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Globe,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronRight,
  Check,
  ShieldCheck
} from 'lucide-vue-next'
import SocialIcon from '@/components/SocialIcon.vue'
import { company } from '@/data/siteData'
import { useConsultationModal } from '@/composables/useConsultationModal'

const { openModal } = useConsultationModal()
const newsletterEmail = ref('')
const subscribed = ref(false)

function handleNewsletter() {
  if (!newsletterEmail.value.trim()) return
  subscribed.value = true
  newsletterEmail.value = ''
}
</script>

<template>
  <footer class="bg-[#031B4E] text-gray-300 pt-14 pb-24 sm:pb-10 border-t-4 border-[#00BDE0]">
    <div class="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
      <!-- Top Inner CTA Card -->
      <div
        class="rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
      >
        <div class="flex items-start gap-4">
          <div
            class="w-12 h-12 rounded-2xl bg-[#00BDE0]/15 border border-[#00BDE0]/30 text-[#FFB800] flex items-center justify-center shrink-0"
          >
            <Globe class="w-6 h-6" />
          </div>
          <div>
            <h3 class="text-xl sm:text-2xl font-bold font-heading text-white">
              Looking for Trusted Visa Guidance in Faisalabad?
            </h3>
            <p class="text-xs sm:text-sm text-white/75 mt-1">
              Work Permits • Study Visas • Visit Visas • Mon–Sat: 11:00 AM – 8:00 PM • 45+ Global Destinations
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            @click="openModal()"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00BDE0] hover:bg-[#00A5C4] text-white text-sm font-bold shadow-md transition cursor-pointer"
          >
            <Calendar class="w-4 h-4" />
            <span>Schedule Consultation</span>
          </button>

          <a
            :href="company.phoneHref"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 hover:border-[#00BDE0] text-white text-sm font-semibold transition"
          >
            <Phone class="w-4 h-4 text-[#00BDE0]" />
            <span>{{ company.phoneDisplay }}</span>
          </a>
        </div>
      </div>

      <!-- 4-Column Footer Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
        <!-- Brand Column -->
        <div class="lg:col-span-4 space-y-4">
          <div class="flex items-center gap-3">
            <div
              class="w-10 h-10 rounded-full bg-gradient-to-br from-[#00BDE0] to-sky-500 p-0.5 flex items-center justify-center"
            >
              <div class="w-full h-full rounded-full bg-[#031B4E] flex items-center justify-center">
                <Globe class="w-5 h-5 text-[#00BDE0]" />
              </div>
            </div>
            <div>
              <div class="font-heading font-bold text-lg text-white leading-tight">
                Transit Consultancy
              </div>
              <div class="text-xs text-[#00BDE0]">Faisalabad • Pakistan</div>
            </div>
          </div>

          <p class="text-xs sm:text-sm text-gray-300/90 leading-relaxed">
            Transit Consultancy Services (SMC-Private Limited) provides structured, transparent
            guidance for Work Permits, Study Visas, and Visit Visas across 45+ international
            destinations.
          </p>

          <div
            class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-[#FFB800] text-xs font-bold"
          >
            <ShieldCheck class="w-4 h-4" />
            <span>SMC-Private Limited Consultancy</span>
          </div>

          <div>
            <div class="text-xs text-gray-400 mb-2">Connect With Us:</div>
            <div class="flex items-center gap-2">
              <a
                v-for="social in company.socials"
                :key="social.key"
                :href="social.href"
                target="_blank"
                rel="noopener noreferrer"
                :title="social.name"
                :aria-label="social.name"
                class="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#00BDE0] hover:border-[#00BDE0] transition"
              >
                <SocialIcon :name="social.key" size-class="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <!-- Quick Navigation -->
        <div class="lg:col-span-2 space-y-3">
          <h4 class="text-sm font-bold text-white flex items-center gap-2 font-heading">
            <span class="w-2 h-2 rounded-full bg-[#00BDE0]"></span>
            Quick Navigation
          </h4>
          <ul class="space-y-2 text-xs sm:text-sm">
            <li>
              <RouterLink to="/" class="inline-flex items-center gap-1.5 hover:text-[#00BDE0] transition">
                <ChevronRight class="w-3.5 h-3.5 text-[#00BDE0]" /> Home
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/about" class="inline-flex items-center gap-1.5 hover:text-[#00BDE0] transition">
                <ChevronRight class="w-3.5 h-3.5 text-[#00BDE0]" /> About Us
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/services" class="inline-flex items-center gap-1.5 hover:text-[#00BDE0] transition">
                <ChevronRight class="w-3.5 h-3.5 text-[#00BDE0]" /> Visa Services
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/destinations" class="inline-flex items-center gap-1.5 hover:text-[#00BDE0] transition">
                <ChevronRight class="w-3.5 h-3.5 text-[#00BDE0]" /> Global Destinations
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/news" class="inline-flex items-center gap-1.5 hover:text-[#00BDE0] transition">
                <ChevronRight class="w-3.5 h-3.5 text-[#00BDE0]" /> Guides &amp; Insights
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/contact" class="inline-flex items-center gap-1.5 hover:text-[#00BDE0] transition">
                <ChevronRight class="w-3.5 h-3.5 text-[#00BDE0]" /> Contact Us
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/privacy-policy" class="inline-flex items-center gap-1.5 hover:text-[#00BDE0] transition">
                <ChevronRight class="w-3.5 h-3.5 text-[#00BDE0]" /> Privacy Policy
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Services & Pathways -->
        <div class="lg:col-span-3 space-y-3">
          <h4 class="text-sm font-bold text-white flex items-center gap-2 font-heading">
            <span class="w-2 h-2 rounded-full bg-[#FFB800]"></span>
            Visa Pathways
          </h4>
          <ul class="space-y-2 text-xs sm:text-sm">
            <li class="flex items-start gap-2">
              <Check class="w-4 h-4 text-[#00BDE0] shrink-0 mt-0.5" />
              <RouterLink to="/destinations?tab=work" class="hover:text-[#00BDE0] transition">
                International Work Permits (40 Countries)
              </RouterLink>
            </li>
            <li class="flex items-start gap-2">
              <Check class="w-4 h-4 text-[#FFB800] shrink-0 mt-0.5" />
              <RouterLink to="/destinations?tab=study" class="hover:text-[#00BDE0] transition">
                Study Visas &amp; University Admissions (33 Countries)
              </RouterLink>
            </li>
            <li class="flex items-start gap-2">
              <Check class="w-4 h-4 text-[#00BDE0] shrink-0 mt-0.5" />
              <RouterLink to="/destinations?tab=visit" class="hover:text-[#00BDE0] transition">
                Tourist, Business &amp; Family Visit Visas (39 Countries)
              </RouterLink>
            </li>
            <li class="flex items-start gap-2">
              <Check class="w-4 h-4 text-[#FFB800] shrink-0 mt-0.5" />
              <RouterLink to="/services#assessment" class="text-[#FFB800] font-semibold hover:underline">
                Personalized Profile Assessment
              </RouterLink>
            </li>
            <li class="flex items-start gap-2">
              <Check class="w-4 h-4 text-[#00BDE0] shrink-0 mt-0.5" />
              <RouterLink to="/news" class="hover:text-[#00BDE0] transition">
                Documentation &amp; Interview Guidance
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Contact & Newsletter -->
        <div class="lg:col-span-3 space-y-3">
          <h4 class="text-sm font-bold text-white flex items-center gap-2 font-heading">
            <span class="w-2 h-2 rounded-full bg-[#FFB800]"></span>
            Contact &amp; Office
          </h4>

          <ul class="space-y-2.5 text-xs sm:text-sm">
            <li class="flex items-start gap-2.5">
              <MapPin class="w-4 h-4 text-[#00BDE0] shrink-0 mt-0.5" />
              <a :href="company.mapsUrl" target="_blank" rel="noopener noreferrer" class="hover:text-white transition">
                {{ company.address }}
              </a>
            </li>
            <li class="flex items-center gap-2.5">
              <Phone class="w-4 h-4 text-[#00BDE0] shrink-0" />
              <a :href="company.phoneHref" class="hover:text-white transition font-semibold">
                {{ company.phoneDisplay }}
              </a>
            </li>
            <li class="flex items-center gap-2.5">
              <Mail class="w-4 h-4 text-[#FFB800] shrink-0" />
              <a :href="company.emailHref" class="hover:text-white transition break-all">
                {{ company.email }}
              </a>
            </li>
            <li class="flex items-start gap-2.5">
              <Clock class="w-4 h-4 text-[#FFB800] shrink-0 mt-0.5" />
              <div>
                <div class="text-[#FFB800] font-semibold">Mon–Sat: {{ company.hoursShort }}</div>
                <div class="text-xs text-gray-400">{{ company.closedDay }}</div>
              </div>
            </li>
          </ul>

          <!-- Mini Newsletter Box -->
          <div class="pt-2">
            <div class="text-[11px] font-bold uppercase tracking-wider text-white/80 mb-1.5">
              Destination Updates
            </div>
            <p v-if="subscribed" class="text-xs text-[#00BDE0] font-semibold">
              Subscribed! We will share new visa openings with you.
            </p>
            <form v-else @submit.prevent="handleNewsletter" class="flex gap-1.5">
              <input
                v-model="newsletterEmail"
                type="email"
                required
                placeholder="Email address"
                class="w-full min-w-0 px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#00BDE0]"
              />
              <button
                type="submit"
                class="shrink-0 px-3.5 py-2 rounded-xl bg-[#00BDE0] hover:bg-[#00A5C4] text-white text-xs font-bold transition cursor-pointer"
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </div>

      <!-- Disclaimer Strip -->
      <div class="rounded-2xl bg-white/5 border border-white/10 px-5 py-3.5 text-xs text-gray-300/80 leading-relaxed">
        <strong class="text-[#FFB800]">DISCLAIMER:</strong> {{ company.disclaimer }}
      </div>

      <!-- Featured Resources Strip (Sunny Skies Style) -->
      <div class="pt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-300/90">
        <span class="font-bold text-white">Featured Visa Guides &amp; Resources:</span>
        <RouterLink to="/destinations?tab=work" class="hover:text-[#00BDE0] transition">Work Permit Pathways</RouterLink>
        <span class="text-white/30">•</span>
        <RouterLink to="/destinations?tab=study" class="hover:text-[#00BDE0] transition">Study Abroad Admissions</RouterLink>
        <span class="text-white/30">•</span>
        <RouterLink to="/destinations?tab=visit" class="hover:text-[#00BDE0] transition">Visit &amp; Tourist Visas</RouterLink>
        <span class="text-white/30">•</span>
        <RouterLink to="/news?category=Documentation" class="hover:text-[#00BDE0] transition">Bank Statement Checklist</RouterLink>
        <span class="text-white/30">•</span>
        <RouterLink to="/news?category=Interview%20Prep" class="hover:text-[#00BDE0] transition">Consular Interview Prep</RouterLink>
        <span class="text-white/30">•</span>
        <RouterLink to="/contact" class="hover:text-[#00BDE0] transition">Faisalabad Office Directions</RouterLink>
      </div>

      <!-- Bottom Copyright Row -->
      <div
        class="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400"
      >
        <div>
          &copy; {{ new Date().getFullYear() }} {{ company.legalName }}. All Rights Reserved.
        </div>
        <div class="flex flex-wrap items-center gap-4">
          <span class="text-[#FFB800] font-semibold">Work • Study • Visit Visas</span>
          <span>•</span>
          <RouterLink to="/privacy-policy" class="hover:text-white transition">
            Privacy Policy &amp; Disclaimer
          </RouterLink>
        </div>
      </div>
    </div>
  </footer>
</template>
