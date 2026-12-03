import { VError } from '@lvce-editor/verror'
import * as ImportScript from '../ImportScript/ImportScript.ts'
import { isModuleNotFoundError } from '../isModuleNotFoundError/IsModuleNotFoundError.ts'
import { TypeScriptNotFoundError } from '../TypeScriptNotFoundError/TypeScriptNotFoundError.ts'

interface TypeScriptCompiler {
  readonly ScriptTarget: { readonly ESNext: number }
  readonly transpileModule: (
    code: string,
    options: { readonly compilerOptions: { readonly target: number } },
  ) => { readonly outputText: string }
}

export const loadTypeScript = async (typescriptPath: string): Promise<TypeScriptCompiler> => {
  try {
    const typescript = await ImportScript.importScript(typescriptPath)
    const actual = typescript.default
    if (!actual) {
      throw new Error('missing default export')
    }
    return actual as TypeScriptCompiler
  } catch (error) {
    if (isModuleNotFoundError(error)) {
      throw new TypeScriptNotFoundError(typescriptPath)
    }
    throw new VError(error, `Failed to load typescript`)
  }
}
