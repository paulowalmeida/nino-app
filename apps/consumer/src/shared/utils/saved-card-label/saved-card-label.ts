import type { SavedCard } from '@custom_types/payment/saved-card.type'

/* WHY: o Asaas manda a bandeira em caixa alta. */
export const cardBrandName = (brand: string): string =>
  brand === 'UNKNOWN'
    ? 'Cartão'
    : brand.charAt(0).toUpperCase() + brand.slice(1).toLowerCase()

export const savedCardLabel = (card: SavedCard): string =>
  `${cardBrandName(card.brand)} •••• ${card.last4}`

export const savedCardExpiryLabel = (card: SavedCard): string =>
  `vence ${card.expiryMonth}/${card.expiryYear.slice(-2)}`
