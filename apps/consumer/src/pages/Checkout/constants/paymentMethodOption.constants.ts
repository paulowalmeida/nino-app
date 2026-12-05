import type { PaymentMethod } from '@custom_types/order/payment-method'
import type { PaymentMethodOption } from '@pages/checkout/types/checkout/PaymentMethodOption.type'

/** Ordem de exibição: o mais comum primeiro, dinheiro por último. */
export const PAYMENT_METHOD_ORDER: readonly PaymentMethod[] = [
  'PIX_ONLINE',
  'CREDIT_CARD_ONLINE',
  'PIX_ON_DELIVERY',
  'CREDIT_CARD_ON_DELIVERY',
  'DEBIT_CARD_ON_DELIVERY',
  'CASH',
]

export const ONLINE_PAYMENT_METHODS: readonly PaymentMethod[] = [
  'PIX_ONLINE',
  'CREDIT_CARD_ONLINE',
]

export const PAYMENT_METHOD_OPTION: Record<PaymentMethod, PaymentMethodOption> =
  {
    PIX_ONLINE: {
      title: 'Pix',
      icon: 'payment-pix',
      deliveryHint: 'O QR aparece assim que a loja aceitar',
      pickupHint: 'O QR aparece assim que a loja aceitar',
    },
    CREDIT_CARD_ONLINE: {
      title: 'Cartão de crédito',
      icon: 'payment-card',
      deliveryHint: 'Pague agora, direto no app',
      pickupHint: 'Pague agora, direto no app',
    },
    PIX_ON_DELIVERY: {
      title: 'Pix',
      icon: 'payment-pix',
      deliveryHint: 'QR ou chave da loja na entrega',
      pickupHint: 'QR ou chave da loja na retirada',
    },
    CREDIT_CARD_ON_DELIVERY: {
      title: 'Cartão de crédito',
      icon: 'payment-card',
      deliveryHint: 'Na maquininha do entregador',
      pickupHint: 'Na maquininha da loja',
    },
    DEBIT_CARD_ON_DELIVERY: {
      title: 'Cartão de débito',
      icon: 'payment-card',
      deliveryHint: 'Na maquininha do entregador',
      pickupHint: 'Na maquininha da loja',
    },
    CASH: {
      title: 'Dinheiro',
      icon: 'payment-cash',
      deliveryHint: 'Avise se precisa de troco',
      pickupHint: 'Avise se precisa de troco',
    },
  }
