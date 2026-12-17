import { describe, it, expect } from 'vitest'
import { reintentar } from './reintentar.ts'

describe('reintentar', () => {
  it('no permite números menores que 1', async () => {
    let llamadas = 0
    const fn = async () => {
      llamadas++
      return 'ok'
    }
    await expect(reintentar(fn, 0)).rejects.toThrow(
      'Intentos debe ser al menos 1',
    )
    expect(llamadas).toBe(0)
  })

  it('funciona al primer intento', async () => {
    let llamadas = 0
    const noFalla = async () => {
      llamadas++
      return 'ok'
    }
    const resultado = await reintentar(noFalla, 3)
    expect(resultado).toBe('ok')
    expect(llamadas).toBe(1)
  })

  it('si falla 2 veces y funciona la 3.ª, devuelve el resultado', async () => {
    let llamadas = 0
    const fallaDosVeces = async () => {
      llamadas++
      if (llamadas < 3) throw new Error(`falló el intento ${llamadas}`)
      return 'ok'
    }
    const resultado = await reintentar(fallaDosVeces, 3)
    expect(resultado).toBe('ok')
    expect(llamadas).toBe(3)
  })

  it('si falla 2 veces, devuelve el resultado', async () => {
    let llamadas = 0
    const fallaDosVeces = async () => {
      llamadas++
      throw new Error(`falló el intento ${llamadas}`)
    }
    await expect(reintentar(fallaDosVeces, 2)).rejects.toThrow(
      'falló el intento 2',
    )
    expect(llamadas).toBe(2)
  })

  it('fallan todas', async () => {
    let llamadas = 0
    const fallaTresVeces = async () => {
      llamadas++
      throw new Error(`falló el intento ${llamadas}`)
    }
    await expect(reintentar(fallaTresVeces, 3)).rejects.toThrow(
      'falló el intento 3',
    )
    expect(llamadas).toBe(3)
  })
})
