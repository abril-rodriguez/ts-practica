import { describe, it, expect } from 'vitest'
import { type Producto, calcularTotal } from './pedidos.ts'

const leche: Producto = { nombre: 'Leche', precio: 2500, cantidad: 6 }
const galletitas: Producto = { nombre: 'Galletitas', precio: 3000, cantidad: 3 }
const arroz: Producto = { nombre: 'Arroz', precio: 1500, cantidad: 2 }

describe('calcularTotal', () => {
  it('suma un pedido con 3 productos distintos', () => {
    // 2500*6 + 3000*3 + 1500*2 = 15000 + 9000 + 3000
    expect(
      calcularTotal({ id: 1, productos: [leche, galletitas, arroz] }),
    ).toBe(27000)
  })

  it('devuelve 0 para un pedido sin productos', () => {
    expect(calcularTotal({ id: 2, productos: [] })).toBe(0)
  })

  it('multiplica el precio por la cantidad', () => {
    expect(calcularTotal({ id: 3, productos: [galletitas] })).toBe(9000)
  })

  it('maneja precios con decimales', () => {
    const pedido = {
      id: 4,
      productos: [
        { nombre: 'A', precio: 10.1, cantidad: 1 },
        { nombre: 'B', precio: 20.2, cantidad: 1 },
      ],
    }
    // 10.1 + 20.2 da 30.299999999999997 por punto flotante: toBe(30.3) fallaría
    expect(calcularTotal(pedido)).not.toBe(30.3)
    expect(calcularTotal(pedido)).toBeCloseTo(30.3)
  })
})
