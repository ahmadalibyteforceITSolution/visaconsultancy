<script setup>
import { usePageLoader } from '@/composables/usePageLoader'

const { isLoading } = usePageLoader()
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-350 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isLoading"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      class="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FCFDFF]/95 backdrop-blur-md px-6 select-none"
    >
      <!-- Soft Ambient Sky Glow -->
      <div
        class="absolute w-80 h-80 rounded-full bg-[#00BDE0]/10 blur-3xl pointer-events-none"
      ></div>
      <div
        class="absolute w-64 h-64 rounded-full bg-[#FFB800]/10 blur-3xl -translate-x-20 translate-y-10 pointer-events-none"
      ></div>

      <!-- Orbiting Aeroplane Illustration -->
      <div class="relative w-36 h-36 flex items-center justify-center mb-6">
        <!-- Outer Dashed Flight Path Ring -->
        <svg
          class="absolute inset-0 w-full h-full animate-orbit-slow"
          viewBox="0 0 144 144"
          fill="none"
        >
          <circle
            cx="72"
            cy="72"
            r="64"
            stroke="#CCF2F9"
            stroke-width="2.5"
            stroke-dasharray="8 8"
          />
          <circle
            cx="72"
            cy="72"
            r="52"
            stroke="#00BDE0"
            stroke-opacity="0.35"
            stroke-width="2"
            stroke-dasharray="28 18"
          />
        </svg>

        <!-- Inner Globe Circle -->
        <div
          class="w-22 h-22 rounded-full bg-gradient-to-br from-[#ECF5FB] via-white to-[#E0F7FA] border-2 border-[#CCF2F9] shadow-card flex items-center justify-center relative overflow-hidden"
        >
          <!-- Subtle Latitude/Longitude Arcs -->
          <svg
            class="absolute inset-0 w-full h-full text-[#00BDE0]/20"
            viewBox="0 0 88 88"
            fill="none"
          >
            <ellipse cx="44" cy="44" rx="22" ry="38" stroke="currentColor" stroke-width="1.5" />
            <line x1="6" y1="44" x2="82" y2="44" stroke="currentColor" stroke-width="1.5" />
            <path d="M14 26 Q44 34 74 26" stroke="currentColor" stroke-width="1.5" />
            <path d="M14 62 Q44 54 74 62" stroke="currentColor" stroke-width="1.5" />
          </svg>

          <!-- Animated Flying Aeroplane SVG -->
          <svg
            class="w-11 h-11 text-[#0A3366] relative z-10 animate-plane-bob drop-shadow-sm"
            viewBox="0 0 64 64"
            fill="none"
          >
            <!-- Jet Contrail -->
            <path
              d="M6 44 L18 36"
              stroke="#00BDE0"
              stroke-width="3"
              stroke-linecap="round"
              stroke-dasharray="4 4"
            />
            <path
              d="M11 49 L21 42"
              stroke="#FFB800"
              stroke-width="2.5"
              stroke-linecap="round"
            />
            <!-- Aeroplane Body & Wings -->
            <path
              d="M54 12L34 25L18 20L13 24L27 33L21 41L14 40L11 43L19 47L23 55L26 52L25 45L33 39L42 53L46 48L41 32L54 12Z"
              fill="#0A3366"
            />
            <!-- Cyan Wing Highlight -->
            <path
              d="M54 12L34 25L39 30L54 12Z"
              fill="#00BDE0"
            />
          </svg>
        </div>

        <!-- Orbiting Mini Gold Dot -->
        <div class="absolute inset-0 animate-orbit-plane pointer-events-none">
          <div
            class="w-3.5 h-3.5 rounded-full bg-[#FFB800] border-2 border-white shadow-md mx-auto -mt-1.5"
          ></div>
        </div>
      </div>

      <!-- Brand & Flight Route Caption -->
      <div class="text-center space-y-2 relative z-10">
        <div class="font-heading font-bold text-xl sm:text-2xl text-[#0A3366] tracking-tight">
          Transit <span class="text-[#00BDE0]">Consultancy</span>
        </div>

        <div
          class="inline-flex items-center gap-2 text-xs font-semibold text-[#566593] bg-white border border-[#CCF2F9] px-4 py-1.5 rounded-full shadow-xs"
        >
          <span>Faisalabad</span>
          <span class="text-[#00BDE0] font-bold">✈</span>
          <span>Global Destinations</span>
        </div>

        <!-- Smooth Progress Bar -->
        <div class="w-48 h-1.5 bg-[#ECF5FB] rounded-full overflow-hidden mx-auto mt-3">
          <div
            class="h-full w-1/2 rounded-full bg-gradient-to-r from-[#00BDE0] via-[#0284C7] to-[#FFB800] animate-flight-progress"
          ></div>
        </div>
      </div>
    </div>
  </Transition>
</template>
