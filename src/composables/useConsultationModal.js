import { reactive } from 'vue'

export const consultationModalState = reactive({
  isOpen: false,
  country: '',
  service: ''
})

export function useConsultationModal() {
  function openModal({ country = '', service = '' } = {}) {
    consultationModalState.country = country
    consultationModalState.service = service
    consultationModalState.isOpen = true
  }

  function closeModal() {
    consultationModalState.isOpen = false
  }

  return {
    state: consultationModalState,
    openModal,
    closeModal
  }
}
