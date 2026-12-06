import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'

import type { GuestOrderStatus } from '@custom_types/order/guest-order-status'
import type { SavedCard } from '@custom_types/payment/saved-card.type'
import { cardPaymentRequest } from '@pages/order-payment/adapters/card-payment-request/card-payment-request.adapter'
import { NEW_CARD_OPTION } from '@pages/order-payment/constants/new-card-option.constants'
import { useOrderCardPayment } from '@pages/order-payment/hooks/useOrderCardPayment/useOrderCardPayment'
import type { CardPaymentFormValues } from '@pages/order-payment/types/card-payment-form-values.type'
import { detectCardBrand } from '@pages/order-payment/utils/card-number/card-number'
import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'

/* WHY: o que a conta e o pedido já sabem vem preenchido; o cliente digita
 * só o que é do cartão. O CVV some depois de uma recusa, como no banco. */
export const useCardPaymentForm = (
  orderId: string | undefined,
  token: string | undefined,
  order: GuestOrderStatus | undefined,
  savedCards: SavedCard[] | undefined
) => {
  const { consumer } = useConsumerSession()
  const cardPayment = useOrderCardPayment(orderId, token)
  const form = useForm<CardPaymentFormValues>({
    defaultValues: {
      cardChoice: '',
      holderName: consumer?.name?.toUpperCase() ?? '',
      holderCpf: consumer?.cpf ?? '',
      holderEmail: consumer?.email ?? '',
      addressNumber: order?.details?.deliveryAddress?.number ?? '',
      saveCard: true,
    },
  })
  const cardChoice = useWatch({ control: form.control, name: 'cardChoice' })
  const cardNumber = useWatch({ control: form.control, name: 'number' })

  useEffect(() => {
    if (cardChoice || !savedCards) return
    form.setValue('cardChoice', savedCards[0]?.id ?? NEW_CARD_OPTION)
  }, [cardChoice, savedCards, form])

  const payWithCard = form.handleSubmit((values) =>
    cardPayment.mutate(cardPaymentRequest(values, consumer !== null), {
      onError: () => form.resetField('ccv', { defaultValue: '' }),
    })
  )

  return {
    cardForm: form,
    isNewCard: cardChoice === NEW_CARD_OPTION,
    cardBrand: detectCardBrand(cardNumber ?? ''),
    canSaveCard: consumer !== null,
    needsHolderEmail: !consumer?.email,
    payWithCard,
    isPayingWithCard: cardPayment.isPending,
    cardPaymentError: cardPayment.error?.message,
  }
}
