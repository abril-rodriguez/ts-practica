export interface Producto {
  nombre: string
  precio: number
  cantidad: number
}

export interface Pedido {
  id: number
  productos: Producto[]
}

export function calcularTotal(pedido: Pedido): number {
  let total = 0
  for (const producto of pedido.productos) {
    total += producto.precio * producto.cantidad
  }
  return total
}
