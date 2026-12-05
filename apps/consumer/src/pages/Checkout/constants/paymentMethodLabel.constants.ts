import type { PaymentMethod } from '@custom_types/order/payment-method'

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  PIX_ONLINE: 'Pix online',
  CREDIT_CARD_ONLINE: 'Crédito online',
  PIX_ON_DELIVERY: 'Pix na entrega',
  CREDIT_CARD_ON_DELIVERY: 'Crédito na entrega',
  DEBIT_CARD_ON_DELIVERY: 'Débito na entrega',
  CASH: 'Dinheiro',
}
