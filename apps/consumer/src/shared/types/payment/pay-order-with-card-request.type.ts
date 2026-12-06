import type { NewCard } from '@custom_types/payment/new-card.type'

export type PayOrderWithCardRequest = {
  savedCardId?: string
  newCard?: NewCard
  holderEmail?: string
  saveCard?: boolean
}
