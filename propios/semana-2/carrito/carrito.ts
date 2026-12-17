import { calcularTotal, type Producto } from '../../semana-1/pedidos/pedidos'

export class Carrito {
  private productos: Producto[] = []

  agregar(producto: Producto): number | void {
    for (let i = 0; i < this.productos.length; i++) {
      if (producto.nombre === this.productos[i].nombre) {
        this.productos[i].cantidad =
          this.productos[i].cantidad + producto.cantidad
        return this.productos[i].cantidad
      }
    }
    this.productos.push({ ...producto })
  }

  quitar(nombre: string): void {
    this.productos = this.productos.filter((p) => p.nombre !== nombre)
  }

  total(): number {
    const pedido = {
      id: 1,
      productos: this.productos,
    }
    return calcularTotal(pedido)
  }

  cantidadItems(): number {
    let total = 0
    for (let i = 0; i < this.productos.length; i++) {
      total = total + this.productos[i].cantidad
    }
    return total
  }
}
