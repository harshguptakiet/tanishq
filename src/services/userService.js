import apiClient from './apiClient'
import { createCrudService } from './crudFactory'

const resource = '/users'
const base = createCrudService(resource)

export const userService = {
  ...base,
  changePassword(payload) {
    return apiClient.post(`${resource}/change-password`, payload)
  },
  activityLog(params) {
    return apiClient.get(`${resource}/activity`, { params })
  },
}

export default userService

