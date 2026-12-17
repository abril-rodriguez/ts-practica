export interface UsuarioApi {
  id: number
  name: string
  email: string
}

export function esUsuarioApi(x: unknown): x is UsuarioApi {
  return (
    typeof x === 'object' &&
    x !== null &&
    'id' in x &&
    typeof x.id === 'number' &&
    'name' in x &&
    typeof x.name === 'string' &&
    'email' in x &&
    typeof x.email === 'string'
  )
}
