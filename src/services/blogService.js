import { createCrudService } from './crudFactory'

const resource = '/blogs'
const base = createCrudService(resource)

export const blogService = {
  ...base,
  featured() {
    return base.list({ featured: true })
  },
}

export default blogService

