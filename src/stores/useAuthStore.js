import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import authService from '@/services/authService'
import { useUiStore } from './useUiStore'

export const useAuthStore = defineStore('auth', () => {
  const uiStore = useUiStore()

  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const accessToken = ref(localStorage.getItem('accessToken'))
  const refreshToken = ref(localStorage.getItem('refreshToken'))
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => Boolean(accessToken.value))

  const persist = () => {
    if (accessToken.value) {
      localStorage.setItem('accessToken', accessToken.value)
    }
    if (refreshToken.value) {
      localStorage.setItem('refreshToken', refreshToken.value)
    }
    if (user.value) {
      localStorage.setItem('user', JSON.stringify(user.value))
      localStorage.setItem('userRoles', JSON.stringify(user.value?.roles || []))
    }
  }

  const clear = () => {
    user.value = null
    accessToken.value = null
    refreshToken.value = null
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
    localStorage.removeItem('userRoles')
  }

  const login = async (credentials) => {
    loading.value = true
    error.value = null
    try {
      const data = await authService.login(credentials)
      user.value = data.user
      accessToken.value = data.accessToken
      refreshToken.value = data.refreshToken
      persist()
      uiStore.showToast({ type: 'success', title: 'Welcome back', message: `Hello ${data.user.firstName}!` })
      return data
    } catch (err) {
      error.value = err.message
      throw err
    } finally {
      loading.value = false
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } finally {
      clear()
    }
  }

  const fetchProfile = async () => {
    if (!isAuthenticated.value) return null
    try {
      const profile = await authService.profile()
      user.value = profile
      persist()
      return profile
    } catch (err) {
      clear()
      throw err
    }
  }

  return {
    user,
    accessToken,
    refreshToken,
    isAuthenticated,
    loading,
    error,
    login,
    logout,
    fetchProfile,
  }
})

export default useAuthStore

