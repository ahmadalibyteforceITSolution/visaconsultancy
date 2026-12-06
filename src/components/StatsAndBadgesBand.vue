<script setup>
import {
  ShieldCheck,
  Briefcase,
  GraduationCap,
  FileCheck2,
  Globe,
  Award,
  Sparkles
} from 'lucide-vue-next'
import { stats, trustBadges } from '@/data/siteData'

const iconMap = {
  shield: ShieldCheck,
  briefcase: Briefcase,
  graduation: GraduationCap,
  fileCheck: FileCheck2,
  globe: Globe,
  award: Award
}
</script>

<template>
  <div>
    <!-- Dark Navy Stats Strip -->
    <section
      class="bg-gradient-to-r from-[#031B4E] via-[#0A3366] to-[#031B4E] py-8 text-white relative z-10 shadow-md border-y-2 border-[#00BDE0]/40"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/15 text-center">
          <div v-for="stat in stats" :key="stat.label" class="px-4">
            <div
              :class="[
                'text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading tracking-tight',
                stat.color === 'cyan' ? 'text-[#00BDE0]' : 'text-[#FFB800]'
              ]"
            >
              {{ stat.value }}
            </div>
            <div class="text-xs sm:text-sm text-white/80 font-medium mt-1">
              {{ stat.label }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Navy-to-Sky Trust Badges Banner -->
    <section
      class="py-10 bg-gradient-to-r from-[#031B4E] via-[#0A3366] to-[#0284C7] text-white shadow-xl relative overflow-hidden"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div class="text-center mb-7">
          <span
            class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white"
          >
            <Sparkles class="w-3.5 h-3.5 text-[#FFB800]" />
            <span>Work Permits • Study Visas • Visit Visas • 45+ Global Destinations</span>
          </span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div
            v-for="badge in trustBadges"
            :key="badge.label"
            class="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 text-center hover:bg-white/15 transition flex flex-col items-center justify-center gap-2.5"
          >
            <component
              :is="iconMap[badge.icon]"
              :class="[
                'w-6 h-6',
                badge.color === 'cyan' ? 'text-[#00BDE0]' : 'text-[#FFB800]'
              ]"
            />
            <span class="text-xs font-semibold text-white leading-snug">
              {{ badge.label }}
            </span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
