import type * as TypeScript from 'typescript'
import { VError } from '@lvce-editor/verror'
import * as ImportScript from '../ImportScript/ImportScript.ts'
import { isModuleNotFoundError } from '../isModuleNotFoundError/IsModuleNotFoundError.ts'
import { TypeScriptNotFoundError } from '../TypeScriptNotFoundError/TypeScriptNotFoundError.ts'

export const loadTypeScript = async (typescriptPath: string) => {
  try {
    const typescript = await ImportScript.importScript(typescriptPath)
    const actual = typescript.default
    if (!actual) {
      throw new Error('missing default export')
    }
    return actual as typeof TypeScript
  } catch (error) {
    if (isModuleNotFoundError(error)) {
      throw new TypeScriptNotFoundError(typescriptPath)
    }
    throw new VError(error, `Failed to load typescript`)
  }
}
