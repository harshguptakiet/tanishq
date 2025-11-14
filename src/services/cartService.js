import { createCrudService } from './crudFactory'

const resource = '/cart'
const base = createCrudService(resource)

export const cartService = {
  ...base,
  applyCoupon(code) {
    return base.create({ coupon: code })
  },
  clear() {
    return base.remove('all')
  },
}

export default cartService

