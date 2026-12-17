import { describe, it, expect } from 'vitest'
import { Carrito } from './carrito.ts'

describe('carrito', () => {
  it('Un carrito nuevo tiene total 0 y 0 items.', () => {
    const c = new Carrito()
    expect(c.total()).toBe(0)
    expect(c.cantidadItems()).toBe(0)
  })

  it('Agregar dos productos distintos: el total y la cantidad de items son correctos.', () => {
    const c = new Carrito()
    c.agregar({ nombre: 'Arroz', precio: 1500, cantidad: 2 })
    c.agregar({ nombre: 'Leche', precio: 2500, cantidad: 6 })
    expect(c.total()).toBe(18000)
    expect(c.cantidadItems()).toBe(8)
  })

  it('Agregar el mismo producto dos veces suma la cantidad, y no aparece duplicado.', () => {
    const c = new Carrito()
    c.agregar({ nombre: 'Arroz', precio: 1500, cantidad: 2 })
    c.agregar({ nombre: 'Arroz', precio: 1500, cantidad: 3 })
    expect(c.total()).toBe(7500)
    expect(c.cantidadItems()).toBe(5)
  })

  it('Quitar un producto actualiza el total.', () => {
    const c = new Carrito()
    c.agregar({ nombre: 'Arroz', precio: 1500, cantidad: 2 })
    c.agregar({ nombre: 'Galletitas', precio: 3000, cantidad: 3 })
    expect(c.total()).toBe(12000)
    c.quitar('Galletitas')
    expect(c.total()).toBe(3000)
  })

  it('Quitar uno que no existe no rompe nada y el total no cambia.', () => {
    const c = new Carrito()
    c.agregar({ nombre: 'Arroz', precio: 1500, cantidad: 2 })
    c.agregar({ nombre: 'Galletitas', precio: 3000, cantidad: 3 })
    expect(c.total()).toBe(12000)
    c.quitar('Galletita')
    expect(c.total()).toBe(12000)
  })

  it('Quitar uno que no existe no rompe nada y el total no cambia.', () => {
    const c = new Carrito()
    const leche = { nombre: 'Leche', precio: 1000, cantidad: 1 }
    c.agregar(leche)
    leche.precio = 999999
    expect(c.total()).toBe(1000)
  })
})
