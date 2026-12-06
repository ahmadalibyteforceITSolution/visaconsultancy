<script setup>
import { RouterView } from 'vue-router'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import FloatingActionBar from '@/components/FloatingActionBar.vue'
import ConsultationModal from '@/components/ConsultationModal.vue'
import GuideReaderModal from '@/components/GuideReaderModal.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#FCFDFF] text-[#566593]">
    <SiteHeader />

    <main class="flex-1">
      <RouterView />
    </main>

    <SiteFooter />
    <FloatingActionBar />
    <ConsultationModal />
    <GuideReaderModal />
  </div>
</template>
