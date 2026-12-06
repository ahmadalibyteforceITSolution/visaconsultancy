<script setup>
import { ref, reactive } from 'vue'
import {
  Briefcase,
  GraduationCap,
  Plane,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck
} from 'lucide-vue-next'
import CountryPathwaysSection from '@/components/CountryPathwaysSection.vue'
import GoldStandardBanner from '@/components/GoldStandardBanner.vue'
import FaqGridSection from '@/components/FaqGridSection.vue'
import { processSteps, whyChooseUs } from '@/data/siteData'

const activeTab = ref('work')

function jumpToTab(tab) {
  activeTab.value = tab
  const el = document.getElementById('pathways')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

const overviewCards = [
  {
    id: 'work',
    badge: 'WORK PERMIT',
    title: 'Build Your Career Beyond Borders',
    description:
      'Explore international work opportunities with structured guidance on work permit requirements, documentation, and application procedures.',
    cta: 'Explore Work Permit',
    icon: Briefcase,
    iconBg: 'bg-amber-50 text-amber-600'
  },
  {
    id: 'study',
    badge: 'STUDY VISA',
    title: 'Invest in Your Education. Shape Your Future.',
    description:
      'Explore study opportunities abroad with guidance on destinations, admission requirements, documentation, and study visa applications.',
    cta: 'Explore Study Visa',
    icon: GraduationCap,
    iconBg: 'bg-cyan-50 text-[#00BDE0]'
  },
  {
    id: 'visit',
    badge: 'VISIT VISA',
    title: 'Discover New Destinations',
    description:
      'Plan your international visit with clear guidance on tourist visa requirements, supporting documents, and smooth submission.',
    cta: 'Explore Visit Visa',
    icon: Plane,
    iconBg: 'bg-sky-50 text-sky-600'
  }
]

const intakeForm = reactive({
  serviceRequired: 'Work Permit',
  mainGoal: 'Work Abroad',
  fullName: '',
  email: '',
  phone: '',
  whatsapp: '',
  country: '',
  qualification: '',
  experience: '',
  message: ''
})

const intakeSubmitted = ref(false)
const intakeError = ref('')

function submitIntake() {
  if (!intakeForm.fullName.trim() || !intakeForm.phone.trim() || !intakeForm.country.trim()) {
    intakeError.value = 'Please complete your full name, phone number, and preferred country.'
    return
  }
  intakeError.value = ''
  intakeSubmitted.value = true
}
</script>

<template>
  <div>
    <!-- Page Hero -->
    <section class="py-14 sm:py-20 bg-gradient-to-b from-[#F8FBFE] via-[#ECF5FB] to-white border-b border-gray-100">
      <div class="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-4">
        <span
          class="inline-block px-4 py-1.5 rounded-full bg-white border border-[#CCF2F9] text-xs font-bold uppercase tracking-wider text-[#0A3366]"
        >
          Our Services
        </span>
        <h1 class="text-3xl sm:text-5xl font-bold font-heading text-[#0A3366]">
          Visa Consultancy <span class="text-[#00BDE0]">Services</span>
        </h1>
        <p class="text-sm sm:text-base text-[#566593] max-w-3xl mx-auto leading-relaxed">
          Every international journey begins with the right guidance. Choose the visa pathway that
          matches your goals and get professional support for work permits, study visas, and visit
          visas.
        </p>
      </div>

      <!-- 3 Service Overview Cards -->
      <div class="max-w-7xl mx-auto px-4 sm:px-8 mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="card in overviewCards"
          :key="card.id"
          class="bg-white rounded-3xl p-7 border border-[#CCF2F9] shadow-card hover:shadow-card-hover transition flex flex-col justify-between"
        >
          <div>
            <div class="flex items-center justify-between mb-4">
              <div :class="['w-12 h-12 rounded-2xl flex items-center justify-center', card.iconBg]">
                <component :is="card.icon" class="w-6 h-6" />
              </div>
              <span class="text-[11px] font-bold px-3 py-1 rounded-full bg-[#ECF5FB] text-[#0A3366]">
                {{ card.badge }}
              </span>
            </div>

            <h2 class="text-xl font-bold font-heading text-[#0A3366] mb-2">
              {{ card.title }}
            </h2>
            <p class="text-sm text-[#566593] leading-relaxed">
              {{ card.description }}
            </p>
          </div>

          <div class="pt-5 mt-5 border-t border-gray-100">
            <button
              type="button"
              @click="jumpToTab(card.id)"
              class="w-full inline-flex items-center justify-between text-sm font-bold text-[#00BDE0] hover:text-[#0A3366] transition cursor-pointer"
            >
              <span>{{ card.cta }}</span>
              <ArrowRight class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Tabbed Country Pathways -->
    <CountryPathwaysSection :initial-tab="activeTab" :show-search="true" />

    <!-- 5-Step Process -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <span class="text-xs font-bold uppercase tracking-widest text-[#00BDE0]">Our Process</span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366] mt-2">
            From Consultation to Your Next Step
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          <div
            v-for="item in processSteps"
            :key="item.step"
            class="bg-[#F8FBFE] rounded-3xl p-6 border border-[#CCF2F9] shadow-card"
          >
            <div class="text-2xl font-extrabold font-heading text-[#00BDE0] mb-2">
              {{ item.step }}
            </div>
            <h3 class="text-base font-bold font-heading text-[#0A3366] mb-1.5">{{ item.title }}</h3>
            <p class="text-xs sm:text-sm text-[#566593]">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive 3 Easy Steps Profile Assessment Form -->
    <section id="assessment" class="py-16 sm:py-20 bg-[#F6FAFC] border-y border-gray-100">
      <div class="max-w-4xl mx-auto px-4 sm:px-8">
        <div class="text-center mb-10 space-y-2">
          <span
            class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E0F7FA] text-[#0A3366] text-xs font-bold uppercase tracking-wider"
          >
            <ClipboardCheck class="w-3.5 h-3.5 text-[#00BDE0]" />
            <span>3 Easy Steps</span>
          </span>
          <h2 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366]">
            Your Journey Starts With Three Simple Questions
          </h2>
          <p class="text-sm text-[#566593]">
            Tell us what you need, share your goal, and submit your profile for advisor review.
          </p>
        </div>

        <div class="bg-white rounded-3xl p-6 sm:p-10 border border-[#CCF2F9] shadow-card">
          <div v-if="intakeSubmitted" class="text-center py-8 space-y-4">
            <CheckCircle2 class="w-14 h-14 text-emerald-500 mx-auto" />
            <h3 class="text-2xl font-bold font-heading text-[#0A3366]">
              Profile Submitted Successfully!
            </h3>
            <p class="text-sm text-[#566593] max-w-md mx-auto">
              Thank you, <strong>{{ intakeForm.fullName }}</strong>. We have logged your
              <strong>{{ intakeForm.serviceRequired }}</strong> inquiry for
              <strong>{{ intakeForm.country }}</strong> and will contact you on
              <strong>{{ intakeForm.phone }}</strong>.
            </p>
            <button
              type="button"
              @click="intakeSubmitted = false"
              class="px-6 py-2.5 rounded-full bg-[#00BDE0] text-white text-sm font-bold cursor-pointer"
            >
              Submit Another Assessment
            </button>
          </div>

          <form v-else @submit.prevent="submitIntake" class="space-y-6">
            <!-- Step 1 & Step 2 Pill Selectors -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-[#0A3366] mb-2">
                  Step 01 • Service Required *
                </label>
                <div class="grid grid-cols-3 gap-2">
                  <button
                    v-for="srv in ['Work Permit', 'Study Visa', 'Visit Visa']"
                    :key="srv"
                    type="button"
                    @click="intakeForm.serviceRequired = srv"
                    :class="[
                      'py-2.5 px-2 rounded-xl text-xs font-bold border transition cursor-pointer',
                      intakeForm.serviceRequired === srv
                        ? 'bg-[#00BDE0] text-white border-[#00BDE0]'
                        : 'bg-[#F8FBFE] text-[#0A3366] border-gray-200 hover:border-[#00BDE0]'
                    ]"
                  >
                    {{ srv }}
                  </button>
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-[#0A3366] mb-2">
                  Step 02 • Main Goal *
                </label>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    v-for="goal in ['Work Abroad', 'Study Abroad', 'Travel', 'Visit Family']"
                    :key="goal"
                    type="button"
                    @click="intakeForm.mainGoal = goal"
                    :class="[
                      'py-2.5 px-2 rounded-xl text-xs font-bold border transition cursor-pointer',
                      intakeForm.mainGoal === goal
                        ? 'bg-[#0A3366] text-white border-[#0A3366]'
                        : 'bg-[#F8FBFE] text-[#0A3366] border-gray-200 hover:border-[#0A3366]'
                    ]"
                  >
                    {{ goal }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Step 3 Details -->
            <div class="pt-4 border-t border-gray-100">
              <div class="text-xs font-bold uppercase tracking-wider text-[#00BDE0] mb-4">
                Step 03 • Your Profile Details
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-[#0A3366] mb-1">Full Name *</label>
                  <input
                    v-model="intakeForm.fullName"
                    type="text"
                    placeholder="Your full name"
                    class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                  />
                </div>
                <div>
                  <label class="block text-xs font-bold text-[#0A3366] mb-1">Email Address</label>
                  <input
                    v-model="intakeForm.email"
                    type="email"
                    placeholder="you@example.com"
                    class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                  />
                </div>
                <div>
                  <label class="block text-xs font-bold text-[#0A3366] mb-1">Phone Number *</label>
                  <input
                    v-model="intakeForm.phone"
                    type="tel"
                    placeholder="+92 300 1234567"
                    class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                  />
                </div>
                <div>
                  <label class="block text-xs font-bold text-[#0A3366] mb-1">WhatsApp Number</label>
                  <input
                    v-model="intakeForm.whatsapp"
                    type="tel"
                    placeholder="Same or alternate WhatsApp"
                    class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                  />
                </div>
                <div>
                  <label class="block text-xs font-bold text-[#0A3366] mb-1">
                    Preferred Country *
                  </label>
                  <input
                    v-model="intakeForm.country"
                    type="text"
                    placeholder="e.g. Canada, Sweden, Finland"
                    class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                  />
                </div>
                <div>
                  <label class="block text-xs font-bold text-[#0A3366] mb-1">Qualification</label>
                  <input
                    v-model="intakeForm.qualification"
                    type="text"
                    placeholder="e.g. Bachelor's, Master's, Diploma"
                    class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                  />
                </div>
              </div>

              <div class="mt-4">
                <label class="block text-xs font-bold text-[#0A3366] mb-1">
                  Work Experience &amp; Message
                </label>
                <textarea
                  v-model="intakeForm.message"
                  rows="3"
                  placeholder="Briefly share your work experience, language tests, or travel timeline..."
                  class="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFE] border border-gray-200 text-sm text-[#0A3366] focus:outline-none focus:border-[#00BDE0]"
                ></textarea>
              </div>
            </div>

            <p v-if="intakeError" class="text-xs font-semibold text-rose-600">{{ intakeError }}</p>

            <button
              type="submit"
              class="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#00BDE0] hover:bg-[#00A5C4] text-white font-bold text-sm shadow-lg shadow-[#00BDE0]/25 transition cursor-pointer"
            >
              <span>SUBMIT YOUR INQUIRY</span>
              <ArrowRight class="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- Why Choose Us 6 Cards -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in whyChooseUs"
            :key="item.number"
            class="bg-[#F8FBFE] rounded-3xl p-6 border border-[#CCF2F9] shadow-card space-y-2"
          >
            <div class="text-xl font-extrabold font-heading text-[#00BDE0]">{{ item.number }}</div>
            <h3 class="text-lg font-bold font-heading text-[#0A3366]">{{ item.title }}</h3>
            <p class="text-sm text-[#566593]">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <GoldStandardBanner />
    <FaqGridSection />
  </div>
</template>
