import { describe, it, expect } from 'vitest'
import { describirRespuesta } from './narrowing.ts'

describe('describirRespuesta', () => {
  it('describe un string', () => {
    expect(describirRespuesta('Hola')).toBe('Texto: Hola')
  })

  it('describe un número', () => {
    expect(describirRespuesta(100)).toBe('Número: 100')
  })

  it('describe null', () => {
    expect(describirRespuesta(null)).toBe('Sin respuesta')
  })

  // Casos borde: '' y 0 son falsy, pero siguen siendo string y number
  it('trata el string vacío como texto', () => {
    expect(describirRespuesta('')).toBe('Texto: ')
  })

  it('trata el 0 como número', () => {
    expect(describirRespuesta(0)).toBe('Número: 0')
  })
})
