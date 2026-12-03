import { expect, jest, test } from '@jest/globals'

const mock = {
  importScript: (_url: string): Promise<{ readonly default?: unknown }> => Promise.resolve({}),
}
jest.unstable_mockModule('../src/parts/ImportScript/ImportScript.ts', () => ({
  importScript: (url: string) => mock.importScript(url),
}))

const LoadTypeScript = await import('../src/parts/LoadTypeScript/LoadTypeScript.ts')

test('loadTypeScript', async () => {
  const typescript = {}
  mock.importScript = () => Promise.resolve({ default: typescript })
  const typescriptPath = '/test/typescript.js'
  expect(await LoadTypeScript.loadTypeScript(typescriptPath)).toBe(typescript)
})

test('loadTypeScript - error - missing default export', async () => {
  mock.importScript = () => Promise.resolve({})
  const typescriptPath = '/test/typescript.js'
  await expect(LoadTypeScript.loadTypeScript(typescriptPath)).rejects.toThrow(
    new Error('Failed to load typescript: missing default export'),
  )
})

test('loadTypeScript - error', async () => {
  mock.importScript = () => Promise.reject(new TypeError('x is not a function'))
  const typescriptPath = '/test/typescript.js'
  await expect(LoadTypeScript.loadTypeScript(typescriptPath)).rejects.toThrow(
    new Error('Failed to load typescript: TypeError: x is not a function'),
  )
})

test('loadTypeScript - error - not found', async () => {
  class ModuleNotFoundError extends Error {
    code: string
    constructor() {
      super('module not found')
      this.code = 'ERR_MODULE_NOT_FOUND'
    }
  }
  mock.importScript = () => Promise.reject(new ModuleNotFoundError())
  const typescriptPath = '/test/typescript.js'
  await expect(LoadTypeScript.loadTypeScript(typescriptPath)).rejects.toThrow(
    new Error('Failed to load typescript: Typescript not found at "/test/typescript.js"'),
  )
})
