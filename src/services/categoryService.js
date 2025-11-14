import { createCrudService } from './crudFactory'

const resource = '/categories'
const base = createCrudService(resource)

export const categoryService = {
  ...base,
  tree() {
    return base.list({ tree: true })
  },
}

export default categoryService

