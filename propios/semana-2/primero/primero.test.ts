import { describe, it, expect } from 'vitest'
import { primero } from './primero.ts'
import { crearUsuario } from '../fabrica/fabrica.ts'

const usuarios = [
  crearUsuario({ rol: 'admin' }),
  crearUsuario({ id: 4 }),
  crearUsuario({ telefono: '8373643' }),
]

describe('primero', () => {
  it('la función devuelve el primer elemento de un arreglo de números', () => {
    expect(primero([10, 20, 30])).toBe(10)
  })
  it('la función devuelve el primer elemento de un arreglo de objetos', () => {
    expect(primero(usuarios)).toBe(usuarios[0])
  })
  it('la función vacía devuelve undefined', () => {
    expect(primero([])).toBeUndefined()
  })
})
