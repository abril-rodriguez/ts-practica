import type { Usuario } from '../../semana-1/usuario/usuario'

const clientePrueba: Usuario = {
  id: 145,
  email: 'cliente@example.com',
  rol: 'cliente',
  telefono: '12345678',
}

type Rol = Usuario['rol']

export function crearUsuario(overrides?: Partial<Usuario>): Usuario {
  return { ...clientePrueba, ...overrides }
}

export function contarPorRol(usuarios: Usuario[]): Record<Rol, number> {
  const totalUsuarios: Record<Rol, number> = { admin: 0, cliente: 0 }
  for (const usuario of usuarios) {
    totalUsuarios[usuario.rol]++
  }
  return totalUsuarios
}
