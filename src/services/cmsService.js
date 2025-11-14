import { createCrudService } from './crudFactory'

const resource = '/cms/pages'
const base = createCrudService(resource)

export const cmsService = {
  ...base,
}

export default cmsService

