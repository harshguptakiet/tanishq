import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const toasts = ref([])
  const modals = ref([])
  const drawer = ref(null)
  // Dark mode removed

  const showToast = ({ type = 'info', title, message, duration = 4000 }) => {
    const id = crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}`
    toasts.value.push({ id, type, title, message, duration })
    setTimeout(() => dismissToast(id), duration)
  }

  const dismissToast = (id) => {
    toasts.value = toasts.value.filter((toast) => toast.id !== id)
  }

  const openModal = (payload) => modals.value.push(payload)
  const closeModal = (id) => {
    modals.value = modals.value.filter((modal) => modal.id !== id)
  }

  const openDrawer = (payload) => {
    drawer.value = payload
  }

  const closeDrawer = () => {
    drawer.value = null
  }

  // Dark mode state and persistence removed

  if (typeof window !== 'undefined') {
    window.addEventListener('app:error', (event) => {
      showToast({
        type: 'error',
        title: 'Error',
        message: event.detail?.message || 'Action failed',
      })
    })
  }

  return {
    toasts,
    modals,
    drawer,
    showToast,
    dismissToast,
    openModal,
    closeModal,
    openDrawer,
    closeDrawer,
    // dark mode removed
  }
})

export default useUiStore

