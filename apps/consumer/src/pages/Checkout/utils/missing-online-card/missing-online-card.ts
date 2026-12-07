import type { CardChoice } from '@custom_types/payment/card-choice.type'
import type { PaymentMethod } from '@custom_types/order/payment-method'
import { storedChoiceForUnit } from '@utils/card-choices/card-choices'

/* WHY: cartão online é cobrado logo depois do pedido; sem cartão escolhido,
 * o pedido nasceria sem como pagar. */
export const isMissingOnlineCard = (
  paymentMethod: PaymentMethod,
  unitId: string,
  cardChoice: CardChoice | null
) =>
  paymentMethod === 'CREDIT_CARD_ONLINE' &&
  !storedChoiceForUnit(unitId, cardChoice)
