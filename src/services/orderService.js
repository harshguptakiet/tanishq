import apiClient from './apiClient'
import { createCrudService } from './crudFactory'

const resource = '/orders'
const base = createCrudService(resource)

export const orderService = {
  ...base,
  refund(id, payload) {
    return apiClient.post(`${resource}/${id}/refund`, payload)
  },
  shippingLabel(id) {
    return apiClient.get(`${resource}/${id}/shipping-label`, { responseType: 'blob' })
  },
}

export default orderService

