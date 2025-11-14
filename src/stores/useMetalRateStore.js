import { defineStore } from 'pinia'
import { ref } from 'vue'
import metalRateService from '@/services/metalRateService'
import { useUiStore } from './useUiStore'

export const useMetalRateStore = defineStore('metalRates', () => {
  const uiStore = useUiStore()
  const rates = ref([])
  const loading = ref(false)
  const preview = ref([])

  const fetchRates = async () => {
    loading.value = true
    try {
      const data = await metalRateService.list()
      rates.value = data.items || data
    } finally {
      loading.value = false
    }
  }

  const updateRate = async (payload) => {
    loading.value = true
    try {
      await metalRateService.create(payload)
      uiStore.showToast({ type: 'success', title: 'Metal rates updated' })
      await fetchRates()
    } finally {
      loading.value = false
    }
  }

  const previewImpact = async (payload) => {
    preview.value = await metalRateService.previewImpact(payload)
    return preview.value
  }

  return {
    rates,
    loading,
    preview,
    fetchRates,
    updateRate,
    previewImpact,
  }
})

export default useMetalRateStore

