const state = {
  typescriptPath: '',
}

export const get = () => {
  return state.typescriptPath
}

export const set = (value: string) => {
  state.typescriptPath = value
}
