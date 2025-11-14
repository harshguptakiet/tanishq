import { defineStore } from 'pinia'
import { ref } from 'vue'
import categoryService from '@/services/categoryService'

export const useCategoryStore = defineStore('categories', () => {
  const categories = ref([])
  const tree = ref([])
  const loading = ref(false)

  const fetchCategories = async () => {
    loading.value = true
    try {
      const data = await categoryService.list()
      categories.value = data.items || data
      return categories.value
    } finally {
      loading.value = false
    }
  }

  const fetchTree = async () => {
    try {
      const data = await categoryService.tree()
      tree.value = data.items || data
    } catch (error) {
      console.warn('Unable to fetch category tree', error)
    }
  }

  return {
    categories,
    tree,
    loading,
    fetchCategories,
    fetchTree,
  }
})

export default useCategoryStore

