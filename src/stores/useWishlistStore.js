import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useUiStore } from './useUiStore'

const persistedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]')

export const useWishlistStore = defineStore('wishlist', () => {
  const uiStore = useUiStore()
  const items = ref(persistedWishlist)

  const persist = () => {
    localStorage.setItem('wishlist', JSON.stringify(items.value))
  }

  const toggleWishlist = (product) => {
    const exists = items.value.some((item) => item.id === product.id)
    if (exists) {
      items.value = items.value.filter((item) => item.id !== product.id)
      uiStore.showToast({ type: 'info', title: 'Removed from wishlist', message: product.name })
    } else {
      items.value.push(product)
      uiStore.showToast({ type: 'success', title: 'Saved to wishlist', message: product.name })
    }
    persist()
  }

  const isWishlisted = (productId) => items.value.some((item) => item.id === productId)

  return {
    items,
    toggleWishlist,
    isWishlisted,
  }
})

export default useWishlistStore

