<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import FloatingActionBar from '@/components/FloatingActionBar.vue'
import ConsultationModal from '@/components/ConsultationModal.vue'
import GuideReaderModal from '@/components/GuideReaderModal.vue'
import AeroplaneLoader from '@/components/AeroplaneLoader.vue'
import { usePageLoader } from '@/composables/usePageLoader'

const { finishLoading } = usePageLoader()

onMounted(() => {
  finishLoading(650)
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#FCFDFF] text-[#566593]">
    <AeroplaneLoader />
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
