import { describe, it, expect } from 'vitest'
import { esEmailValido } from './email.ts'

describe('esEmailValido', () => {
  it.each([
    ['abril@mail.com', 'email común'],
    ['example@example.com', 'email del ejemplo'],
    ['Abril@Mail.COM', 'con mayúsculas'],
    ['a@b', 'mínimo: un carácter de cada lado'],
  ])('acepta %s (%s)', (email) => {
    expect(esEmailValido(email)).toBe(true)
  })

  it.each([
    ['', 'vacío'],
    ['abrilmail.com', 'sin @'],
    ['example@@example.com', 'dos @ seguidas'],
    ['a@b@c.com', 'dos @ separadas'],
    ['@mail.com', 'sin texto antes de la @'],
    ['abril@', 'sin texto después de la @'],
    ['abril @mail.com', 'espacio en el medio'],
    [' abril@mail.com', 'espacio al principio'],
  ])('rechaza "%s" (%s)', (email) => {
    expect(esEmailValido(email)).toBe(false)
  })
})
