<script setup>
import { ref, computed, watch } from 'vue'
import { ArrowRight, Search, Globe, Briefcase, GraduationCap, Plane, MapPin } from 'lucide-vue-next'
import { assetUrl } from '@/utils/assetUrl'
import { visaCategories } from '@/data/siteData'
import { useConsultationModal } from '@/composables/useConsultationModal'

const props = defineProps({
  initialTab: {
    type: String,
    default: 'work'
  },
  showSearch: {
    type: Boolean,
    default: false
  }
})

const { openModal } = useConsultationModal()
const activeTab = ref(props.initialTab)
const selectedRegion = ref('All')
const searchQuery = ref('')

watch(
  () => props.initialTab,
  (val) => {
    if (val && visaCategories[val]) {
      activeTab.value = val
      selectedRegion.value = 'All'
    }
  }
)

watch(activeTab, () => {
  selectedRegion.value = 'All'
})

const tabs = [
  { id: 'work', label: 'Work Permit', count: visaCategories.work.countries.length, icon: Briefcase },
  { id: 'study', label: 'Study Visa', count: visaCategories.study.countries.length, icon: GraduationCap },
  { id: 'visit', label: 'Visit Visa', count: visaCategories.visit.countries.length, icon: Plane }
]

const currentCategory = computed(() => visaCategories[activeTab.value] || visaCategories.work)

const availableRegions = computed(() => {
  const regions = new Set(currentCategory.value.countries.map((c) => c.region))
  return ['All', ...Array.from(regions)]
})

const filteredCountries = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return currentCategory.value.countries.filter((c) => {
    const matchesRegion = selectedRegion.value === 'All' || c.region === selectedRegion.value
    if (!matchesRegion) return false
    if (!q) return true
    return (
      c.name.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q) ||
      c.highlight.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q)
    )
  })
})

const serviceValueMap = {
  work: 'Work Permit Guidance',
  study: 'Study Visa & Admissions',
  visit: 'Visit / Tourist Visa'
}

const fallbackImageMap = {
  work: '/images/showcase-work.jpg',
  study: '/images/showcase-study.jpg',
  visit: '/images/showcase-visit.jpg'
}

function getCountryImage(code) {
  return assetUrl(`/images/countries/${code}.jpg`)
}

function onImgError(e) {
  const fallback = assetUrl(fallbackImageMap[activeTab.value] || '/images/showcase-work.jpg')
  if (!e.target.src.endsWith(fallback)) {
    e.target.src = fallback
  }
}
</script>

<template>
  <section
    id="pathways"
    class="py-16 sm:py-20 bg-gradient-to-b from-[#FCFDFF] via-[#ECF5FB] to-white border-t border-gray-100"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-8">
      <!-- Centered Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-10">
        <span
          class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E0F7FA] text-[#0A3366] text-xs font-bold uppercase tracking-wider mb-3"
        >
          <Globe class="w-3.5 h-3.5 text-[#00BDE0]" />
          <span>{{ currentCategory.badge }} • Global Destinations</span>
        </span>
        <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366] tracking-tight">
          {{ currentCategory.heading }}
        </h2>
        <p class="text-sm sm:text-base text-[#566593] mt-3 leading-relaxed">
          {{ currentCategory.description }}
        </p>
      </div>

      <!-- Filter Pill Tabs + Optional Search -->
      <div class="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">
        <div
          class="inline-flex flex-wrap items-center justify-center gap-2 bg-white p-2 rounded-full shadow-card border border-[#CCF2F9]"
        >
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            @click="activeTab = tab.id"
            :class="[
              'inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer',
              activeTab === tab.id
                ? 'bg-[#00BDE0] text-white shadow-md shadow-[#00BDE0]/25'
                : 'text-[#0A3366] hover:bg-[#F8FBFE]'
            ]"
          >
            <component :is="tab.icon" class="w-4 h-4" />
            <span>{{ tab.label }}</span>
            <span
              :class="[
                'text-[11px] px-2 py-0.5 rounded-full',
                activeTab === tab.id ? 'bg-white/25 text-white' : 'bg-[#ECF5FB] text-[#0A3366]'
              ]"
            >
              {{ tab.count }}
            </span>
          </button>
        </div>

        <div v-if="showSearch" class="relative w-full md:w-72">
          <Search class="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Filter country or region..."
            class="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#CCF2F9] text-sm text-[#0A3366] shadow-sm focus:outline-none focus:border-[#00BDE0]"
          />
        </div>
      </div>

      <!-- Region Sub-Filter Pills (Europe, North America, Oceania, Middle East, Asia) -->
      <div class="flex flex-wrap items-center justify-center gap-2 mb-10">
        <button
          v-for="region in availableRegions"
          :key="region"
          type="button"
          @click="selectedRegion = region"
          :class="[
            'px-4 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer',
            selectedRegion === region
              ? 'bg-[#0A3366] text-white border-[#0A3366] shadow-xs'
              : 'bg-white text-[#0A3366] border-[#CCF2F9] hover:border-[#00BDE0]'
          ]"
        >
          {{ region === 'All' ? 'All Regions' : region }}
        </button>
      </div>

      <!-- Country Cards Grid with Country Landmark Pictures -->
      <div
        v-if="filteredCountries.length"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <div
          v-for="country in filteredCountries"
          :key="`${activeTab}-${country.code}-${country.name}`"
          class="group bg-white rounded-3xl overflow-hidden border border-[#E0F7FA] shadow-card hover:shadow-card-hover hover:-translate-y-1 transition duration-300 flex flex-col justify-between"
        >
          <div>
            <!-- Country Picture Banner -->
            <div class="relative h-44 bg-[#ECF5FB] overflow-hidden">
              <img
                :src="getCountryImage(country.code)"
                :alt="`${country.name} — ${currentCategory.label} Destination`"
                loading="lazy"
                @error="onImgError"
                class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-[#031B4E]/80 via-[#031B4E]/20 to-transparent"
              ></div>

              <!-- Top Left Code + Flag Badge -->
              <div
                class="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm text-xs font-extrabold text-[#0A3366]"
              >
                <span class="text-sm leading-none">{{ country.flag }}</span>
                <span class="text-[#00BDE0]">{{ country.code }}</span>
              </div>

              <!-- Top Right Region Pill -->
              <span
                class="absolute top-3 right-3 inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#031B4E]/75 backdrop-blur-sm text-white border border-white/15"
              >
                <MapPin class="w-2.5 h-2.5 text-[#FFB800]" />
                {{ country.region }}
              </span>

              <!-- Country Name Overlay on Bottom of Photo -->
              <div class="absolute bottom-3 left-4 right-4">
                <h3 class="text-lg font-bold font-heading text-white leading-tight drop-shadow-sm">
                  {{ country.name }}
                </h3>
              </div>
            </div>

            <!-- Card Body -->
            <div class="p-5">
              <div
                class="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200/80 inline-block px-2.5 py-0.5 rounded-full mb-2.5"
              >
                {{ country.highlight }}
              </div>
              <p class="text-xs sm:text-sm text-[#566593] leading-relaxed">
                {{ country.description }}
              </p>
            </div>
          </div>

          <!-- Action Link -->
          <div class="px-5 pb-5 pt-3 border-t border-gray-100">
            <button
              type="button"
              @click="
                openModal({
                  country: country.name,
                  service: serviceValueMap[activeTab]
                })
              "
              class="w-full inline-flex items-center justify-between text-xs sm:text-sm font-bold text-[#0A3366] group-hover:text-[#00BDE0] transition cursor-pointer"
            >
              <span>Explore Pathway</span>
              <ArrowRight class="w-4 h-4 text-[#00BDE0] group-hover:translate-x-1 transition" />
            </button>
          </div>
        </div>
      </div>

      <!-- Empty Filter State -->
      <div
        v-else
        class="text-center bg-white rounded-3xl p-10 border border-[#CCF2F9] shadow-card max-w-lg mx-auto"
      >
        <p class="text-base font-bold text-[#0A3366]">No destinations match "{{ searchQuery }}"</p>
        <p class="text-sm text-[#566593] mt-1">
          Try clearing your search or switch between Work Permit, Study Visa, and Visit Visa tabs.
        </p>
        <button
          type="button"
          @click="searchQuery = ''"
          class="mt-4 px-5 py-2 rounded-full bg-[#00BDE0] text-white text-xs font-bold cursor-pointer"
        >
          Reset Filter
        </button>
      </div>

      <!-- Category-Specific Sub-Banner CTA -->
      <div
        class="mt-10 bg-white rounded-2xl p-6 sm:p-7 border border-[#CCF2F9] shadow-card flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div>
          <h3 class="text-lg sm:text-xl font-bold font-heading text-[#0A3366]">
            {{ currentCategory.ctaTitle }}
          </h3>
          <p class="text-xs sm:text-sm text-[#566593] mt-1">
            {{ currentCategory.ctaSubtitle }}
          </p>
        </div>
        <button
          type="button"
          @click="openModal({ service: serviceValueMap[activeTab] })"
          class="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00BDE0] hover:bg-[#00A5C4] text-white text-sm font-bold shadow-md shadow-[#00BDE0]/25 transition cursor-pointer"
        >
          <span>{{ currentCategory.ctaButton }}</span>
          <ArrowRight class="w-4 h-4" />
        </button>
      </div>
    </div>
  </section>
</template>
