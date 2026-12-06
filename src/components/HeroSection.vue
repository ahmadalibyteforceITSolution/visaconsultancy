<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Clock,
  Globe,
  Briefcase,
  ArrowRight,
  Phone,
  Award,
  MapPin,
  CheckCircle2
} from 'lucide-vue-next'
import SocialIcon from '@/components/SocialIcon.vue'
import { assetUrl } from '@/utils/assetUrl'
import { company, heroShowcaseTabs } from '@/data/siteData'
import { useConsultationModal } from '@/composables/useConsultationModal'

const { openModal } = useConsultationModal()
const activeTabId = ref('work')

const socialBrandClasses = {
  facebook: 'text-[#1877F2] border-blue-200 hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]',
  instagram: 'text-[#E4405F] border-pink-200 hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F]',
  whatsapp: 'text-[#25D366] border-emerald-200 hover:bg-[#25D366] hover:text-white hover:border-[#25D366]',
  tiktok: 'text-[#0A3366] border-gray-200 hover:bg-[#0A3366] hover:text-white hover:border-[#0A3366]',
  linkedin: 'text-[#0A66C2] border-sky-200 hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]'
}

const activeTab = computed(
  () => heroShowcaseTabs.find((t) => t.id === activeTabId.value) || heroShowcaseTabs[0]
)
</script>

<template>
  <section class="relative pt-8 pb-16 lg:pt-14 lg:pb-24 overflow-hidden bg-[#F8FBFE]">
    <!-- Soft Airy Background Image Overlay -->
    <div
      class="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
      :style="{ backgroundImage: `url(${assetUrl('/images/hero-bg.jpg')})` }"
    ></div>
    <div
      class="absolute inset-0 bg-gradient-to-r from-[#FCFDFF]/95 via-[#F8FBFE]/88 to-[#ECF5FB]/85 pointer-events-none"
    ></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <!-- Left Column -->
        <div class="lg:col-span-6 space-y-6">
          <!-- Pill Badge -->
          <div
            class="inline-flex items-center gap-2.5 bg-white border border-[#CCF2F9] px-4 py-1.5 rounded-full shadow-sm text-xs font-semibold text-[#0A3366]"
          >
            <span class="w-2.5 h-2.5 rounded-full bg-[#00BDE0]"></span>
            <span>Based in Faisalabad • Work Permits • Study Visas • Visit Visas</span>
          </div>

          <!-- Display Heading -->
          <h1
            class="text-4xl sm:text-5xl lg:text-[54px] font-bold font-heading text-[#0A3366] tracking-tight leading-[1.1]"
          >
            Transit Consultancy
            <span class="block text-[#00BDE0] mt-1">Global Visa Experts</span>
          </h1>

          <!-- Intro Copy -->
          <p class="text-base sm:text-lg text-[#566593] leading-relaxed max-w-xl">
            Welcome to <strong class="text-[#0A3366]">Transit Consultancy Services</strong> in
            Faisalabad! We connect ambition with global opportunity through structured guidance for
            <RouterLink
              to="/services"
              class="font-semibold text-[#0A3366] underline decoration-[#00BDE0]/60 underline-offset-4 hover:text-[#00BDE0] transition"
            >
              work permits, study visas, and visit visas
            </RouterLink>
            across
            <RouterLink
              to="/destinations"
              class="font-semibold text-[#00BDE0] underline decoration-[#00BDE0]/50 underline-offset-4 hover:text-[#0A3366] transition"
            >
              45+ international destinations
            </RouterLink>
            tailored to your individual profile.
          </p>

          <!-- 3 White Mini Info Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div
              class="bg-white rounded-2xl p-3.5 border border-[#ECF5FB] shadow-card flex items-center gap-3"
            >
              <div
                class="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0"
              >
                <Clock class="w-5 h-5" />
              </div>
              <div>
                <div class="text-[10px] font-bold uppercase tracking-wider text-[#566593]">
                  Office Hours
                </div>
                <div class="text-xs font-bold text-[#0A3366]">11:00 AM – 8:00 PM</div>
              </div>
            </div>

            <div
              class="bg-white rounded-2xl p-3.5 border border-[#ECF5FB] shadow-card flex items-center gap-3"
            >
              <div
                class="w-10 h-10 rounded-xl bg-cyan-50 text-[#00BDE0] flex items-center justify-center shrink-0"
              >
                <Globe class="w-5 h-5" />
              </div>
              <div>
                <div class="text-[10px] font-bold uppercase tracking-wider text-[#566593]">
                  Destinations
                </div>
                <div class="text-xs font-bold text-[#0A3366]">45+ Countries</div>
              </div>
            </div>

            <div
              class="bg-white rounded-2xl p-3.5 border border-[#ECF5FB] shadow-card flex items-center gap-3"
            >
              <div
                class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0"
              >
                <Briefcase class="w-5 h-5" />
              </div>
              <div>
                <div class="text-[10px] font-bold uppercase tracking-wider text-[#566593]">
                  Visas Guided
                </div>
                <div class="text-xs font-bold text-[#0A3366]">1500+ Cases</div>
              </div>
            </div>
          </div>

          <!-- Dual Pill CTAs -->
          <div class="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              @click="openModal()"
              class="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#00BDE0] hover:bg-[#00A5C4] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#00BDE0]/30 transition cursor-pointer"
            >
              <span>Book Free Consultation</span>
              <ArrowRight class="w-4 h-4" />
            </button>

            <a
              :href="company.phoneHref"
              class="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white border-2 border-[#CCF2F9] hover:border-[#00BDE0] text-[#0A3366] font-bold text-sm sm:text-base shadow-sm transition"
            >
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <Phone class="w-4 h-4 text-[#00BDE0]" />
              <span>Call Now: {{ company.phoneDisplay }}</span>
            </a>
          </div>

          <!-- Social Links Row -->
          <div class="flex items-center gap-2.5 pt-1">
            <span class="text-xs font-medium text-[#566593] mr-0.5">Connect with us:</span>
            <a
              v-for="social in company.socials"
              :key="social.key"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              :title="social.name"
              :aria-label="social.name"
              :class="[
                'w-9 h-9 rounded-full bg-white border flex items-center justify-center shadow-xs transition',
                socialBrandClasses[social.key] || 'text-[#0A3366] border-gray-200 hover:border-[#00BDE0]'
              ]"
            >
              <SocialIcon :name="social.key" size-class="w-4 h-4" />
            </a>
          </div>
        </div>

        <!-- Right Column: Sunny Skies-Inspired Tabbed Showcase Card -->
        <div class="lg:col-span-6 relative">
          <!-- Floating Top-Right Badge -->
          <div
            class="absolute -top-4 right-4 z-20 inline-flex items-center gap-1.5 bg-white border border-amber-200 px-3.5 py-1.5 rounded-full shadow-md text-xs font-bold text-[#0A3366]"
          >
            <Award class="w-4 h-4 text-[#FFB800]" />
            <span>99% Success Ratio</span>
          </div>

          <div
            class="relative bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-[#E0F7FA]"
          >
            <!-- Top Pill Switcher Tabs -->
            <div class="grid grid-cols-3 gap-1.5 bg-[#F8FBFE] p-1.5 rounded-2xl border border-[#ECF5FB] mb-4">
              <button
                v-for="tab in heroShowcaseTabs"
                :key="tab.id"
                type="button"
                @click="activeTabId = tab.id"
                :class="[
                  'py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer',
                  activeTabId === tab.id
                    ? 'bg-white text-[#0A3366] shadow-sm border border-[#CCF2F9]'
                    : 'text-[#566593] hover:text-[#0A3366]'
                ]"
              >
                {{ tab.label }}
              </button>
            </div>

            <!-- Showcase Visual Frame -->
            <div class="relative rounded-2xl overflow-hidden bg-[#ECF5FB] aspect-[4/3]">
              <img
                :src="assetUrl(activeTab.image)"
                :alt="activeTab.title"
                class="w-full h-full object-cover transition duration-500"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-[#031B4E]/85 via-[#031B4E]/20 to-transparent"
              ></div>

              <!-- Top Left Category Pill on Image -->
              <div
                class="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 bg-[#00BDE0] text-white text-xs font-bold px-3 py-1 rounded-full shadow"
              >
                <span>{{ activeTab.badge }}</span>
              </div>

              <!-- Highlights Overlay -->
              <div class="absolute bottom-20 left-4 right-4 space-y-1.5 text-white">
                <div
                  v-for="(point, i) in activeTab.highlights"
                  :key="i"
                  class="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-lg text-[11px] font-medium mr-1.5"
                >
                  <CheckCircle2 class="w-3.5 h-3.5 text-[#FFB800] shrink-0" />
                  <span>{{ point }}</span>
                </div>
              </div>

              <!-- Bottom Floating White Strip Inside Frame -->
              <div
                class="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm rounded-2xl p-3.5 shadow-lg flex items-center justify-between gap-3"
              >
                <div class="min-w-0">
                  <div class="text-[10px] font-bold uppercase tracking-wider text-[#00BDE0]">
                    {{ activeTab.label }}
                  </div>
                  <div class="text-sm font-bold text-[#0A3366] truncate">
                    {{ activeTab.title }}
                  </div>
                  <div class="text-[11px] text-[#566593] truncate">
                    {{ activeTab.subtitle }}
                  </div>
                </div>
                <button
                  type="button"
                  @click="openModal({ service: activeTab.serviceValue })"
                  class="shrink-0 px-4 py-2 rounded-full bg-[#0A3366] hover:bg-[#00BDE0] text-white text-xs font-bold transition cursor-pointer"
                >
                  Inquire
                </button>
              </div>
            </div>
          </div>

          <!-- Floating Bottom-Left Location Pill -->
          <a
            :href="company.mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="absolute -bottom-4 left-4 z-20 inline-flex items-center gap-1.5 bg-white border border-[#CCF2F9] hover:border-[#00BDE0] px-3.5 py-1.5 rounded-full shadow-md text-xs font-bold text-[#0A3366] transition"
          >
            <MapPin class="w-3.5 h-3.5 text-[#00BDE0]" />
            <span>Faisalabad, Pakistan</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
