import { defineStore } from 'pinia'
import { ref } from 'vue'
import checkoutService from '@/services/checkoutService'
import { useCartStore } from './useCartStore'
import { useUiStore } from './useUiStore'

const steps = ['Address', 'Shipping', 'Payment']

export const useCheckoutStore = defineStore('checkout', () => {
  const cartStore = useCartStore()
  const uiStore = useUiStore()

  const activeStep = ref(0)
  const address = ref({
    name: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pin: '',
    type: 'home',
  })
  const shippingMethod = ref('standard')
  const paymentMethod = ref('card')
  const paymentStatus = ref('idle')
  const orderSummary = ref(null)

  const goToStep = (index) => {
    if (index >= 0 && index < steps.length) {
      activeStep.value = index
    }
  }

  const calculateOrder = async () => {
    const payload = {
      items: cartStore.items,
      address: address.value,
      shippingMethod: shippingMethod.value,
    }
    try {
      orderSummary.value = await checkoutService.calculate(payload)
    } catch (error) {
      orderSummary.value = {
        subtotal: cartStore.subtotal,
        shipping: 0,
        total: cartStore.subtotal,
      }
    }
    return orderSummary.value
  }

  const submitPayment = async (payload = {}) => {
    paymentStatus.value = 'processing'
    try {
      const response = await checkoutService.pay({
        ...payload,
        paymentMethod: paymentMethod.value,
      })
      paymentStatus.value = 'success'
      uiStore.showToast({ type: 'success', title: 'Payment successful' })
      await cartStore.clearCart()
      return response
    } catch (error) {
      paymentStatus.value = 'failed'
      uiStore.showToast({ type: 'error', title: 'Payment failed', message: error.message })
      throw error
    }
  }

  return {
    steps,
    activeStep,
    address,
    shippingMethod,
    paymentMethod,
    paymentStatus,
    orderSummary,
    goToStep,
    calculateOrder,
    submitPayment,
  }
})

export default useCheckoutStore

