import type { CardPaymentFormValues } from '@pages/order-payment/types/card-payment-form-values.type'

export const newCardFormValuesMock: CardPaymentFormValues = {
  cardChoice: 'new-card',
  number: '4444 4444 4444 4444',
  expiry: '12/30',
  ccv: '123',
  holderName: ' ana souza ',
  holderCpf: '529.982.247-25',
  postalCode: '66000-000',
  addressNumber: ' 10 ',
  holderEmail: '',
  saveCard: true,
}
