/**
 * Painel que outra tela pede para a vitrine abrir ao chegar, via `?abrir=`.
 * Os painéis moram na vitrine; quem está fora dela só aponta para eles.
 */
export const STOREFRONT_PANEL_PARAM = 'abrir'

export const STOREFRONT_PANELS = {
  cart: 'sacola',
  search: 'busca',
  coupons: 'cupons',
} as const
