<script setup>
import { ShieldCheck } from 'lucide-vue-next'
import { company } from '@/data/siteData'
</script>

<template>
  <section class="py-14 sm:py-20 bg-[#FCFDFF]">
    <div class="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
      <div class="text-center space-y-3">
        <span
          class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E0F7FA] text-[#0A3366] text-xs font-bold uppercase tracking-wider"
        >
          <ShieldCheck class="w-4 h-4 text-[#00BDE0]" />
          <span>Legal &amp; Compliance</span>
        </span>
        <h1 class="text-3xl sm:text-4xl font-bold font-heading text-[#0A3366]">
          Privacy Policy &amp; Official Disclaimer
        </h1>
        <p class="text-sm text-[#566593]">
          {{ company.legalName }} • {{ company.address }}
        </p>
      </div>

      <div class="bg-white rounded-3xl p-7 sm:p-10 border border-[#CCF2F9] shadow-card space-y-6 text-sm text-[#566593] leading-relaxed">
        <div>
          <h2 class="text-lg font-bold font-heading text-[#0A3366] mb-2">
            1. Official Consultancy Disclaimer
          </h2>
          <p>{{ company.disclaimer }}</p>
        </div>

        <div>
          <h2 class="text-lg font-bold font-heading text-[#0A3366] mb-2">
            2. Information We Collect
          </h2>
          <p>
            When you submit an inquiry, book a consultation, or share profile assessment details
            (such as your name, phone/WhatsApp number, email address, educational background, work
            experience, and preferred destination), we collect this information solely to evaluate
            your visa pathway options and communicate with you regarding your request.
          </p>
        </div>

        <div>
          <h2 class="text-lg font-bold font-heading text-[#0A3366] mb-2">
            3. Confidentiality &amp; Document Handling
          </h2>
          <p>
            All client records and supporting documents shared during consultation are treated with
            strict confidentiality and are never sold or shared with unrelated third parties.
          </p>
        </div>

        <div>
          <h2 class="text-lg font-bold font-heading text-[#0A3366] mb-2">
            4. Contact Regarding Privacy
          </h2>
          <p>
            For questions about your data or this policy, please email us at
            <a :href="company.emailHref" class="text-[#00BDE0] font-semibold hover:underline">
              {{ company.email }}
            </a>
            or call {{ company.phoneDisplay }}.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
