export const importScript = async (url: string): Promise<{ readonly default?: unknown }> => {
  return import(url)
}
