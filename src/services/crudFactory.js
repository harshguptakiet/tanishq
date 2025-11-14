import apiClient from './apiClient'

export const createCrudService = (resource) => ({
  list(params = {}) {
    return apiClient.get(resource, { params })
  },
  get(id) {
    return apiClient.get(`${resource}/${id}`)
  },
  create(payload) {
    return apiClient.post(resource, payload)
  },
  update(id, payload) {
    return apiClient.put(`${resource}/${id}`, payload)
  },
  remove(id) {
    return apiClient.delete(`${resource}/${id}`)
  },
})

