import apiClient from './apiClient'
import { createCrudService } from './crudFactory'

const resource = '/shipping-integrations'
const base = createCrudService(resource)

export const shippingService = {
  ...base,
  testConnection(provider, payload) {
    return apiClient.post(`${resource}/${provider}/test`, payload)
  },
}

export default shippingService

