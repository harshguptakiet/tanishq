import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import cartService from '@/services/cartService'
import { formatPrice } from '@/utils/formatPrice'
import { useUiStore } from './useUiStore'

const persistedCart = JSON.parse(localStorage.getItem('cart') || '[]')

export const useCartStore = defineStore('cart', () => {
  const uiStore = useUiStore()

  const items = ref(persistedCart)
  const coupon = ref(null)
  const loading = ref(false)

  const subtotal = computed(() =>
    items.value.reduce((total, item) => total + item.price * item.quantity, 0),
  )

  const totalItems = computed(() =>
    items.value.reduce((count, item) => count + item.quantity, 0),
  )

  const formattedSubtotal = computed(() => formatPrice(subtotal.value))

  const persist = () => {
    localStorage.setItem('cart', JSON.stringify(items.value))
  }

  const setItems = (payload) => {
    items.value = payload
    persist()
  }

  const fetchCart = async () => {
    loading.value = true
    try {
      const data = await cartService.list()
      setItems(data.items || [])
    } catch (error) {
      console.warn('Falling back to local cart', error)
    } finally {
      loading.value = false
    }
  }

  const addToCart = async (product, quantity = 1) => {
    const existing = items.value.find((item) => item.id === product.id)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({ ...product, quantity })
    }
    persist()
    uiStore.showToast({ type: 'success', title: 'Added to cart', message: product.name })
    try {
      await cartService.create({ productId: product.id, quantity })
    } catch (error) {
      console.warn('Unable to sync cart', error)
    }
  }

  const updateQuantity = async (productId, quantity) => {
    items.value = items.value.map((item) =>
      item.id === productId ? { ...item, quantity } : item,
    )
    persist()
    try {
      await cartService.update(productId, { quantity })
    } catch (error) {
      console.warn('Unable to update cart remotely', error)
    }
  }

  const removeItem = async (productId) => {
    items.value = items.value.filter((item) => item.id !== productId)
    persist()
    uiStore.showToast({ type: 'info', title: 'Item removed' })
    try {
      await cartService.remove(productId)
    } catch (error) {
      console.warn('Unable to remove item remotely', error)
    }
  }

  const applyCoupon = async (code) => {
    try {
      const data = await cartService.applyCoupon(code)
      coupon.value = data
      uiStore.showToast({ type: 'success', title: 'Coupon applied', message: code })
      return data
    } catch (error) {
      uiStore.showToast({ type: 'error', title: 'Invalid coupon', message: error.message })
      throw error
    }
  }

  const clearCart = async () => {
    items.value = []
    coupon.value = null
    persist()
    try {
      await cartService.clear()
    } catch (error) {
      console.warn('Unable to clear cart remotely', error)
    }
  }

  return {
    items,
    coupon,
    loading,
    subtotal,
    formattedSubtotal,
    totalItems,
    fetchCart,
    addToCart,
    updateQuantity,
    removeItem,
    applyCoupon,
    clearCart,
  }
})

export default useCartStore

