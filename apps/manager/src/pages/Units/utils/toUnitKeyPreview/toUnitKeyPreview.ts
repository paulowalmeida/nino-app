// CONSTRAINT: espelha `unitKeyBase` da API e as rotas do consumer
const RESERVED_PATHS = [
  'checkout',
  'conta',
  'pedido',
  'pedidos',
  'produto',
  'promocao',
  'entrar',
]

const toSlug = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const withoutCompany = (name: string, companySlug: string): string => {
  const slug = toSlug(name)
  if (slug === companySlug) return ''
  return slug.startsWith(`${companySlug}-`)
    ? slug.slice(companySlug.length + 1)
    : slug
}

export const toUnitKeyPreview = (
  name: string,
  companySlug: string,
  neighborhood: string
): string => {
  const base =
    withoutCompany(name, companySlug) || toSlug(neighborhood) || 'unidade'
  return RESERVED_PATHS.includes(base) ? `${base}-unidade` : base
}
