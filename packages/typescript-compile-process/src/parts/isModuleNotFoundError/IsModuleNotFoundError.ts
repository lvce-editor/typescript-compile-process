export const isModuleNotFoundError = (error: unknown): boolean => {
  return (
    error !== null &&
    (typeof error === 'object' || typeof error === 'function') &&
    'code' in error &&
    error.code === 'ERR_MODULE_NOT_FOUND'
  )
}
