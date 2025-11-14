import apiClient from './apiClient'
import { createCrudService } from './crudFactory'

const resource = '/checkout'
const base = createCrudService(resource)

export const checkoutService = {
  ...base,
  calculate(payload) {
    return apiClient.post(`${resource}/calculate`, payload)
  },
  pay(payload) {
    return apiClient.post(`${resource}/pay`, payload)
  },
}

export default checkoutService

