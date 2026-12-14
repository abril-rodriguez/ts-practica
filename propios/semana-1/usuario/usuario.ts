export interface Usuario {
  id: number
  email: string
  rol: 'admin' | 'cliente'
  telefono?: string
}

export const admin: Usuario = {
  id: 1,
  email: 'admin@example.com',
  rol: 'admin',
  telefono: '12345678',
}

export const cliente1: Usuario = {
  id: 2,
  email: 'cliente1@example.com',
  rol: 'cliente',
  telefono: '12345679',
}

export const cliente2: Usuario = {
  id: 3,
  email: 'cliente2@example.com',
  rol: 'cliente',
}

export const usuarios: Usuario[] = [admin, cliente1, cliente2]

// Usuario inválido. npm run typecheck da:
// error TS2322: Type '"vendedor"' is not assignable to type '"admin" | "cliente"'.
//
// export const cliente3: Usuario = {
//   id: 4,
//   email: 'cliente3@example.com',
//   rol: 'vendedor',
// }
