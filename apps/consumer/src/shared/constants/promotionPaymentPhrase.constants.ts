import type { PaymentMethod } from '@custom_types/order/payment-method'

export const PROMOTION_PAYMENT_PHRASE: Record<PaymentMethod, string> = {
  PIX_ONLINE: 'no Pix online',
  CREDIT_CARD_ONLINE: 'no crédito online',
  PIX_ON_DELIVERY: 'no Pix na entrega',
  CREDIT_CARD_ON_DELIVERY: 'no crédito na entrega',
  DEBIT_CARD_ON_DELIVERY: 'no débito na entrega',
  CASH: 'em dinheiro',
}
