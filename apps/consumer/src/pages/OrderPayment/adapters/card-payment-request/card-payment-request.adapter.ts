import { onlyDigits } from '@nino/ds/masks'

import type { PayOrderWithCardRequest } from '@custom_types/payment/pay-order-with-card-request.type'
import { NEW_CARD_OPTION } from '@pages/order-payment/constants/new-card-option.constants'
import type { CardPaymentFormValues } from '@pages/order-payment/types/card-payment-form-values.type'
import { splitCardExpiry } from '@pages/order-payment/utils/card-number/card-number'

export const cardPaymentRequest = (
  values: CardPaymentFormValues,
  canSaveCard: boolean
): PayOrderWithCardRequest => {
  if (values.cardChoice !== NEW_CARD_OPTION) {
    return { savedCardId: values.cardChoice }
  }
  return {
    newCard: {
      holderName: values.holderName.trim().toUpperCase(),
      number: onlyDigits(values.number),
      ...splitCardExpiry(values.expiry),
      ccv: onlyDigits(values.ccv),
      holderCpf: onlyDigits(values.holderCpf),
      postalCode: onlyDigits(values.postalCode),
      addressNumber: values.addressNumber.trim(),
    },
    holderEmail: values.holderEmail.trim() || undefined,
    saveCard: canSaveCard && values.saveCard,
  }
}
