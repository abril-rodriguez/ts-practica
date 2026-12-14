import { describe, it, expect } from 'vitest'
import { contarPorRol, crearUsuario } from './fabrica.ts'
import { esEmailValido } from '../../semana-1/email/email.ts'

const usuarios = [
  crearUsuario({ rol: 'admin' }),
  crearUsuario({ rol: 'admin' }),
  crearUsuario(),
]

describe('fábrica de usuarios', () => {
  it('la función sin parámetro devuelve usuario por defecto', () => {
    const usuario = crearUsuario()
    expect(esEmailValido(usuario.email)).toBe(true)
    expect(usuario.rol).toBe('cliente')
  })

  it('la función con overrides sobreescribe el usuario por defecto y el resto de campos se mantiene', () => {
    expect(crearUsuario({ rol: 'admin' }).rol).toBe('admin')
    expect(crearUsuario({ rol: 'admin' }).id).toBe(crearUsuario().id)
    expect(crearUsuario({ rol: 'admin' }).email).toBe(crearUsuario().email)
    expect(crearUsuario({ rol: 'admin' }).telefono).toBe(
      crearUsuario().telefono,
    )
  })

  it('llamar a la función y modificar el email del primero no cambia el del segundo', () => {
    const usuario1 = crearUsuario()
    usuario1.email = 'prueba@example.com'
    const usuario2 = crearUsuario()
    expect(usuario1.email).not.toBe(usuario2.email)
    expect(usuario1.email).toBe('prueba@example.com')
    expect(usuario2.email).toBe('cliente@example.com')
  })

  it('chequea que devuelva vacío los contadores si el arreglo está vacío', () => {
    const usuariosTotales = contarPorRol([])
    expect(usuariosTotales.admin).toBe(0)
    expect(usuariosTotales.cliente).toBe(0)
  })

  it('chequea que devuelva los contadores correspondientes si el arreglo tiene objetos', () => {
    expect(contarPorRol(usuarios)).toEqual({ admin: 2, cliente: 1 })
  })
})
