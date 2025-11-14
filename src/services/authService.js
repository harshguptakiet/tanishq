import apiClient from './apiClient'
import { createCrudService } from './crudFactory'

const resource = '/users'

export const authService = {
  ...createCrudService(resource),
  login(credentials) {
    return apiClient.post('/auth/login', credentials)
  },
  refresh(refreshToken) {
    return apiClient.post('/auth/refresh', { refreshToken })
  },
  logout() {
    return apiClient.post('/auth/logout')
  },
  profile() {
    return apiClient.get('/auth/me')
  },
}

export default authService

