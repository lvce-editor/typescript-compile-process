import * as IpcChildModule from '../IpcChildModule/IpcChildModule.ts'

export const listen = async ({ method, ...params }: { readonly method: number; readonly [key: string]: unknown }) => {
  const module = IpcChildModule.getModule(method)
  const create = module.create as (options: Readonly<Record<string, unknown>>) => ReturnType<typeof module.create>
  const rpc = await create.call(module, params)
  return rpc
}
