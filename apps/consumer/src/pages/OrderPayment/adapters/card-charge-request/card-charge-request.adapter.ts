import type { CardChoice } from '@custom_types/payment/card-choice.type'
import type { PayOrderWithCardRequest } from '@custom_types/payment/pay-order-with-card-request.type'

/* WHY: o cartão digitado e não guardado vai inteiro só nesta cobrança. */
export const cardChargeRequest = (
  cardChoice: CardChoice
): PayOrderWithCardRequest =>
  cardChoice.kind === 'saved'
    ? { savedCardId: cardChoice.card.id }
    : {
        newCard: cardChoice.card,
        saveCard: false,
      }
