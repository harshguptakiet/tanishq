import { createCrudService } from './crudFactory'

const resource = '/banners'
const base = createCrudService(resource)

export const bannerService = {
  ...base,
  reorder(payload) {
    return base.update('order', payload)
  },
}

export default bannerService

