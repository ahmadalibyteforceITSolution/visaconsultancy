<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Calendar,
  Menu,
  X,
  Globe,
  ShieldCheck,
  Award
} from 'lucide-vue-next'
import SocialIcon from '@/components/SocialIcon.vue'
import { company, marqueeItems } from '@/data/siteData'
import { useConsultationModal } from '@/composables/useConsultationModal'

const route = useRoute()
const { openModal } = useConsultationModal()
const mobileOpen = ref(false)

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Services', to: '/services' },
  { name: 'Destinations', to: '/destinations' },
  { name: 'Guides', to: '/news' },
  { name: 'Contact', to: '/contact' }
]

const toneClasses = {
  plain: 'text-[#0A3366]',
  cyan: 'bg-cyan-100 text-cyan-900 border border-cyan-300 font-bold px-2.5 py-0.5 rounded-full',
  amber: 'bg-amber-100 text-amber-900 border border-amber-300 font-bold px-2.5 py-0.5 rounded-full',
  indigo: 'bg-indigo-100 text-indigo-900 border border-indigo-200 font-bold px-2.5 py-0.5 rounded-full',
  emerald: 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold px-2.5 py-0.5 rounded-full'
}

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<template>
  <header class="sticky top-0 z-50 w-full shadow-sm bg-white">
    <!-- Tier 1: Top Announcement Marquee Ticker -->
    <div
      class="ticker-wrap overflow-hidden bg-gradient-to-r from-[#ECF5FB] via-white to-[#E0F7FA] text-[#0A3366] text-[11px] py-2 border-b border-[#00BDE0]/20 select-none"
    >
      <div class="animate-marquee whitespace-nowrap items-center">
        <div
          v-for="dup in 2"
          :key="dup"
          class="flex items-center gap-6 px-4 font-medium text-[#0A3366]"
        >
          <template v-for="(item, idx) in marqueeItems" :key="`${dup}-${idx}`">
            <span class="text-[#00BDE0] font-bold">•</span>
            <a
              v-if="item.href"
              :href="item.href"
              :class="[toneClasses[item.tone], 'inline-flex items-center gap-1 hover:opacity-85 transition']"
            >
              {{ item.text }}
            </a>
            <span
              v-else
              :class="[toneClasses[item.tone], 'inline-flex items-center gap-1']"
            >
              {{ item.text }}
            </span>
          </template>
        </div>
      </div>
    </div>

    <!-- Tier 2: Dark Navy Utility Bar -->
    <div class="hidden lg:block bg-[#031B4E] text-white/90 text-xs py-2 border-b border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
        <div class="flex items-center flex-wrap gap-x-5 gap-y-1">
          <a
            :href="company.phoneHref"
            class="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#00BDE0] transition"
          >
            <Phone class="w-3.5 h-3.5 text-[#00BDE0]" />
            <span>{{ company.phoneDisplay }}</span>
          </a>
          <a
            :href="company.emailHref"
            class="inline-flex items-center gap-1.5 hover:text-[#00BDE0] transition"
          >
            <Mail class="w-3.5 h-3.5 text-[#00BDE0]" />
            <span>{{ company.email }}</span>
          </a>
          <a
            :href="company.mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 hover:text-[#00BDE0] transition"
          >
            <MapPin class="w-3.5 h-3.5 text-[#00BDE0]" />
            <span>{{ company.shortAddress }}</span>
          </a>
          <span class="inline-flex items-center gap-1.5 text-[#FFB800] font-medium">
            <Clock class="w-3.5 h-3.5" />
            <span>Mon–Sat: {{ company.hoursShort }}</span>
          </span>
        </div>

        <div class="flex items-center gap-2.5">
          <span
            class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white/10 border border-white/15 text-[11px] font-semibold text-cyan-200"
          >
            <ShieldCheck class="w-3 h-3 text-[#00BDE0]" />
            SMC-Pvt Ltd
          </span>
          <span
            class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white/10 border border-white/15 text-[11px] font-semibold text-amber-300"
          >
            <Award class="w-3 h-3 text-[#FFB800]" />
            99% Ratio
          </span>

          <div class="h-3.5 w-px bg-white/20 mx-1"></div>

          <span class="text-white/70 text-[11px] mr-0.5">Follow Us:</span>
          <a
            v-for="social in company.socials"
            :key="social.key"
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
            :title="social.name"
            :aria-label="social.name"
            class="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-white/90 hover:bg-[#00BDE0] hover:border-[#00BDE0] hover:text-white transition"
          >
            <SocialIcon :name="social.key" size-class="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>

    <!-- Tier 3: Main White Navbar -->
    <div class="bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 h-18 flex items-center justify-between gap-4">
        <!-- Brand Logo -->
        <RouterLink to="/" class="flex items-center gap-2.5 shrink-0 group">
          <div
            class="w-10 h-10 rounded-full bg-gradient-to-br from-[#00BDE0] to-[#0A3366] p-0.5 shadow-sm flex items-center justify-center group-hover:scale-105 transition"
          >
            <div class="w-full h-full rounded-full bg-white flex items-center justify-center">
              <Globe class="w-5 h-5 text-[#00BDE0]" />
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="font-heading font-bold text-xl sm:text-2xl text-[#0A3366] tracking-tight">
              Transit Consultancy
            </span>
            <span
              class="hidden sm:inline-block text-[11px] font-bold bg-[#E0F7FA] text-[#0A3366] border border-[#00BDE0]/30 px-2.5 py-0.5 rounded-full"
            >
              Visa Experts
            </span>
          </div>
        </RouterLink>

        <!-- Center Navigation Links -->
        <nav class="hidden lg:flex items-center gap-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            :class="[
              'px-3.5 py-2 rounded-xl text-sm font-semibold transition',
              isActive(link.to)
                ? 'bg-[#E0F7FA] text-[#0A3366]'
                : 'text-[#0A3366]/80 hover:text-[#0A3366] hover:bg-[#F8FBFE]'
            ]"
          >
            {{ link.name }}
          </RouterLink>
        </nav>

        <!-- Right Action Pills -->
        <div class="hidden md:flex items-center gap-2.5">
          <a
            :href="company.phoneHref"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-[#CCF2F9] bg-[#F8FBFE] text-[#0A3366] text-xs font-bold hover:border-[#00BDE0] hover:bg-[#E0F7FA] transition"
          >
            <span class="w-6 h-6 rounded-full bg-[#00BDE0] text-white flex items-center justify-center">
              <Phone class="w-3.5 h-3.5" />
            </span>
            <span>Call: {{ company.phoneDisplay }}</span>
          </a>

          <button
            type="button"
            @click="openModal()"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00BDE0] hover:bg-[#00A5C4] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#00BDE0]/25 transition cursor-pointer"
          >
            <Calendar class="w-4 h-4" />
            <span>Book Appointment</span>
          </button>
        </div>

        <!-- Mobile Menu Button -->
        <button
          type="button"
          @click="mobileOpen = !mobileOpen"
          aria-label="Toggle Menu"
          class="lg:hidden p-2.5 rounded-xl border border-[#CCF2F9] text-[#0A3366] hover:bg-[#E0F7FA] transition cursor-pointer"
        >
          <X v-if="mobileOpen" class="w-5 h-5" />
          <Menu v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div
      v-if="mobileOpen"
      class="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-2 shadow-lg"
    >
      <RouterLink
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        @click="mobileOpen = false"
        :class="[
          'block px-4 py-2.5 rounded-xl text-sm font-semibold transition',
          isActive(link.to)
            ? 'bg-[#E0F7FA] text-[#0A3366]'
            : 'text-[#0A3366]/80 hover:bg-[#F8FBFE]'
        ]"
      >
        {{ link.name }}
      </RouterLink>
      <div class="pt-3 border-t border-gray-100 flex flex-col gap-2">
        <a
          :href="company.phoneHref"
          class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#CCF2F9] text-[#0A3366] text-sm font-bold"
        >
          <Phone class="w-4 h-4 text-[#00BDE0]" />
          Call {{ company.phoneDisplay }}
        </a>
        <button
          type="button"
          @click="mobileOpen = false; openModal()"
          class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#00BDE0] text-white text-sm font-bold cursor-pointer"
        >
          <Calendar class="w-4 h-4" />
          Book Appointment
        </button>

        <div class="flex items-center justify-center gap-2.5 pt-2">
          <a
            v-for="social in company.socials"
            :key="`mob-${social.key}`"
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
            :title="social.name"
            :aria-label="social.name"
            class="w-9 h-9 rounded-full bg-[#F8FBFE] border border-[#CCF2F9] flex items-center justify-center text-[#0A3366] hover:bg-[#00BDE0] hover:text-white hover:border-[#00BDE0] transition"
          >
            <SocialIcon :name="social.key" size-class="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  </header>
</template>
