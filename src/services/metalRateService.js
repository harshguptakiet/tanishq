import apiClient from './apiClient'
import { createCrudService } from './crudFactory'

const resource = '/metal-rates'
const base = createCrudService(resource)

export const metalRateService = {
  ...base,
  previewImpact(payload) {
    return apiClient.post(`${resource}/preview`, payload)
  },
}

export default metalRateService

