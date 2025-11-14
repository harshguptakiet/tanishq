import apiClient from './apiClient'
import { createCrudService } from './crudFactory'

const resource = '/products'
const base = createCrudService(resource)

export const productService = {
  ...base,
  bulkUpload(payload) {
    return apiClient.post(`${resource}/bulk-upload`, payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
  updateInventory(id, payload) {
    return apiClient.patch(`${resource}/${id}/inventory`, payload)
  },
}

export default productService

