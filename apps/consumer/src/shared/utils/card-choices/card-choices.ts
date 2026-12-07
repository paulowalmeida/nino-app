import { TYPED_CARD_ID } from '@constants/typed-card-id'
import type { CardChoice } from '@custom_types/payment/card-choice.type'
import type { SavedCard } from '@custom_types/payment/saved-card.type'

export const cardChoiceId = (cardChoice: CardChoice): string =>
  cardChoice.kind === 'saved' ? cardChoice.card.id : TYPED_CARD_ID

export const cardChoiceLast4 = (cardChoice: CardChoice): string =>
  cardChoice.kind === 'saved'
    ? cardChoice.card.last4
    : cardChoice.card.number.slice(-4)

export const cardChoiceBrand = (cardChoice: CardChoice): string | null =>
  cardChoice.kind === 'saved' ? cardChoice.card.brand : cardChoice.brand

export const cardChoiceExpiry = (cardChoice: CardChoice): string =>
  `${cardChoice.card.expiryMonth}/${cardChoice.card.expiryYear.slice(-2)}`

/* WHY: cartão salvo vale só na loja em que foi salvo; o digitado agora
 * aparece primeiro, porque é o que o cliente acabou de escolher. */
export const cardChoicesForUnit = (
  unitId: string,
  savedCards: SavedCard[] = [],
  storedChoice: CardChoice | null
): CardChoice[] => {
  const typedChoices =
    storedChoice?.kind === 'typed' && storedChoice.unitId === unitId
      ? [storedChoice]
      : []
  return [
    ...typedChoices,
    ...savedCards.map((card) => ({ kind: 'saved' as const, unitId, card })),
  ]
}

export const storedChoiceForUnit = (
  unitId: string,
  storedChoice: CardChoice | null
): CardChoice | null =>
  storedChoice?.unitId === unitId ? storedChoice : null
