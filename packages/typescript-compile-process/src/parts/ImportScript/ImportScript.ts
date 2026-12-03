export const importScript = async (url: string): Promise<{ readonly default?: unknown }> => {
  return await import(url)
}
