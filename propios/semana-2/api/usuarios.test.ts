import { describe, it, expect } from 'vitest'
import { esUsuarioApi } from './usuarios'
import { esEmailValido } from '../../semana-1/email/email'

describe('usuarios', () => {
  it('Que response.status sea 200.', async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    expect(response.status).toBe(200)
  })

  it('Que el body sea un arreglo de 10 elementos.', async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    const body: unknown = await response.json()
    if (!Array.isArray(body)) {
      throw new Error('El body no es un arreglo')
    }
    expect(body).toHaveLength(10)
  })

  it('Que todos los elementos pasen esUsuarioApi y tengan un email válido.', async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    const body: unknown = await response.json()
    if (!Array.isArray(body)) {
      throw new Error('El body no es un arreglo')
    }
    expect(
      body.every(
        (element) => esUsuarioApi(element) && esEmailValido(element.email),
      ),
    ).toBe(true)
  })

  it('Un usuario válido devuelve true.', () => {
    const usuario = {
      id: 1,
      name: 'Ana',
      email: 'ana@example.com',
    }
    expect(esUsuarioApi(usuario)).toBe(true)
  })

  it('null, un string y un objeto vacío devuelven false.', () => {
    expect(esUsuarioApi(null)).toBe(false)
    expect(esUsuarioApi(' ')).toBe(false)
    expect(esUsuarioApi({})).toBe(false)
  })

  it('Un objeto con id de tipo string cuando debería ser number', () => {
    const usuario = {
      id: '1',
      name: 'Ana',
      email: 'ana@example.com',
    }
    expect(esUsuarioApi(usuario)).toBe(false)
  })
})

//Los tests que dependen de un servicio externo pueden fallar por causas ajenas a tu código: la red, el servidor caído, un límite de pedidos.
