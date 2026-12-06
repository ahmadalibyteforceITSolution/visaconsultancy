import { ref } from 'vue'

const isLoading = ref(true)
let minTimer = null
let safetyTimer = null
let startedAt = Date.now()

export function usePageLoader() {
  function startLoading() {
    if (minTimer) {
      clearTimeout(minTimer)
      minTimer = null
    }
    if (safetyTimer) {
      clearTimeout(safetyTimer)
      safetyTimer = null
    }
    startedAt = Date.now()
    isLoading.value = true

    // Safety fallback so loader never stays stuck
    safetyTimer = setTimeout(() => {
      isLoading.value = false
    }, 3000)
  }

  function finishLoading(minDuration = 520) {
    const elapsed = Date.now() - startedAt
    const remaining = Math.max(0, minDuration - elapsed)

    if (minTimer) clearTimeout(minTimer)
    minTimer = setTimeout(() => {
      isLoading.value = false
      if (safetyTimer) {
        clearTimeout(safetyTimer)
        safetyTimer = null
      }
    }, remaining)
  }

  return {
    isLoading,
    startLoading,
    finishLoading
  }
}
