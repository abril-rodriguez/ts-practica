import type { Usuario } from '../usuario/usuario.ts'

export type Resultado =
  { ok: true; data: Usuario } | { ok: false; error: string }

export function mostrarResultado(r: Resultado): string {
  if (r.ok) {
    // Acá TypeScript sabe que existe r.data
    return r.data.email
  }
  // Y acá sabe que existe r.error
  return `Error: ${r.error}`
}
