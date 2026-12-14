import { describe, it, expect } from 'vitest'
import { type Resultado, mostrarResultado } from './resultados.ts'
import { admin } from '../usuario/usuario.ts'

describe('mostrarResultado', () => {
  it('devuelve el email cuando el resultado es exitoso', () => {
    const ok: Resultado = { ok: true, data: admin }
    expect(mostrarResultado(ok)).toBe('admin@example.com')
  })

  it('devuelve el mensaje de error cuando falla', () => {
    const error: Resultado = { ok: false, error: 'Usuario no encontrado' }
    expect(mostrarResultado(error)).toBe('Error: Usuario no encontrado')
  })
})
