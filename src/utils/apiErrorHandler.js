export const apiErrorHandler = (error) => {
  if (error.response) {
    const { status, data } = error.response
    const message = data?.message || 'Something went wrong'
    return { status, message }
  }

  if (error.request) {
    return { status: 0, message: 'Network error. Please check your connection.' }
  }

  return { status: 0, message: error.message || 'Unexpected error occurred.' }
}

