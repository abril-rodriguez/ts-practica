// Clases de equivalencia:
// - Válido: texto, una sola @, texto (ej. abril@mail.com, Abril@Mail.COM)
// - Vacío: ''
// - Sin @: abrilmail.com
// - Varias @: abril@@mail.com, a@b@c.com
// - Sin texto antes de la @: @mail.com
// - Sin texto después de la @: abril@
// - Con espacios: 'abril @mail.com', ' abril@mail.com'

export function esEmailValido(email: string): boolean {
  const partes = email.split('@')
  if (partes.length !== 2) return false // vacío, sin @ o con varias @

  const [usuario, dominio] = partes
  return usuario.length > 0 && dominio.length > 0 && !email.includes(' ')
}
