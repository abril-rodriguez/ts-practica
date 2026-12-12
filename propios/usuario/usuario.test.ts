import { describe, it, expect } from 'vitest'
import { usuarios } from './usuario.ts'

describe('Usuario', () => {
  it('todos los usuarios tienen ids distintos', () => {
    const ids = new Set(usuarios.map((u) => u.id))
    expect(ids.size).toBe(usuarios.length)
  })

  it('hay exactamente un admin', () => {
    const admins = usuarios.filter((u) => u.rol === 'admin')
    expect(admins).toHaveLength(1)
  })

  it('hay un cliente con teléfono y uno sin teléfono', () => {
    const clientes = usuarios.filter((u) => u.rol === 'cliente')
    expect(clientes.some((u) => u.telefono !== undefined)).toBe(true)
    expect(clientes.some((u) => u.telefono === undefined)).toBe(true)
  })
})
