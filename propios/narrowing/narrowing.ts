export function describirRespuesta(r: string | number | null): string {
  if (typeof r === 'string') {
    return `Texto: ${r}`
  }
  if (typeof r === 'number') {
    return `Número: ${r}`
  }
  return 'Sin respuesta'
}
