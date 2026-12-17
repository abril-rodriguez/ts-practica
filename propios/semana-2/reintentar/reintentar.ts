export async function reintentar<T>(
  fn: () => Promise<T>,
  intentos: number,
): Promise<T> {
  let ultimoError: unknown
  if (intentos < 1) {
    throw new Error('Intentos debe ser al menos 1')
  } else {
    for (let i = 0; i < intentos; i++) {
      try {
        return await fn()
      } catch (error) {
        ultimoError = error
      }
    }
    throw ultimoError
  }
}
