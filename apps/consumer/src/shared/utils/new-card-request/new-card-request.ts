import { onlyDigits } from '@nino/ds/masks'

import type { NewCard } from '@custom_types/payment/new-card.type'
import type { NewCardFormValues } from '@custom_types/payment/new-card-form-values.type'
import { splitCardExpiry } from '@utils/card-number/card-number'

export const newCardRequest = (values: NewCardFormValues): NewCard => ({
  holderName: values.holderName.trim().toUpperCase(),
  number: onlyDigits(values.number),
  ...splitCardExpiry(values.expiry),
  ccv: onlyDigits(values.ccv),
  holderCpf: onlyDigits(values.holderCpf),
})
