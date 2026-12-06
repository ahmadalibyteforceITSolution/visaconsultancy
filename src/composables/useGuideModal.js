import { reactive } from 'vue'

export const guideModalState = reactive({
  isOpen: false,
  guide: null
})

export function useGuideModal() {
  function openGuide(guide) {
    guideModalState.guide = guide
    guideModalState.isOpen = true
  }

  function closeGuide() {
    guideModalState.isOpen = false
  }

  return {
    state: guideModalState,
    openGuide,
    closeGuide
  }
}
