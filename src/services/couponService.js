import { createCrudService } from './crudFactory'

const resource = '/coupons'
const base = createCrudService(resource)

export const couponService = {
  ...base,
  validate(code) {
    return base.get(`validate/${code}`)
  },
}

export default couponService

