import { defineStore } from 'pinia'
import { ref } from 'vue'
import bannerService from '@/services/bannerService'

export const useBannerStore = defineStore('banners', () => {
  const banners = ref([])
  const loading = ref(false)

  const fetchBanners = async () => {
    loading.value = true
    try {
      const data = await bannerService.list({ active: true })
      banners.value = data.items || data
    } catch (error) {
      banners.value = []
    } finally {
      loading.value = false
    }
  }

  return {
    banners,
    loading,
    fetchBanners,
  }
})

export default useBannerStore

