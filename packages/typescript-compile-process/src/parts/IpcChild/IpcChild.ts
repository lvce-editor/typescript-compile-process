import * as IpcChildModule from '../IpcChildModule/IpcChildModule.ts'

export const listen = async ({
  method,
  ...params
}: {
  readonly method: number
  readonly [key: string]: unknown
}): Promise<unknown> => {
  const module = IpcChildModule.getModule(method)
  const create = module.create as (options: Readonly<Record<string, unknown>>) => Promise<unknown>
  return await create.call(module, params)
}
