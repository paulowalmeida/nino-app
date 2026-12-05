import type { CounterStep } from '@pages/Counter/types/CounterStep.type'
import type { OrderChannel } from '@shared/types/order/order-channel'
import type { PaymentMethod } from '@shared/types/order/payment-method'

export const CASH_NOTES = [2, 5, 10, 20, 50, 100, 200]

export const CASH_SUGGESTION_LIMIT = 3

export const PRODUCT_GRID_SKELETON_TABS = ['first', 'second', 'third']
export const PRODUCT_GRID_SKELETON_CARDS = [
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
]

export const ADDRESS_LOOKUP_SKELETON_ROWS = ['first', 'second', 'third']

/** A linha de apoio de cada destino, igual no cartão de escolha e no papel. */
export const COUNTER_CHANNEL_HINT: Record<OrderChannel, string> = {
  PICKUP: 'Cliente retira no balcão',
  COUNTER: 'Cliente consome no local',
  DELIVERY: 'Cliente recebe no endereço',
  TABLE_TAB: 'Cliente consome no local',
}

/**
 * Como a forma de pagamento entra no meio da frase lida em voz alta: Pix é
 * nome próprio e mantém a maiúscula, os outros dois não.
 */
export const COUNTER_PAYMENT_SPOKEN: Record<PaymentMethod, string> = {
  PIX_ONLINE: 'Pix',
  CREDIT_CARD_ONLINE: 'crédito',
  PIX_ON_DELIVERY: 'Pix',
  CREDIT_CARD_ON_DELIVERY: 'crédito',
  DEBIT_CARD_ON_DELIVERY: 'débito',
  CASH: 'dinheiro',
}

/** A ordem em que o checkout do balcão pergunta as coisas. */
export const COUNTER_STEP_ORDER: CounterStep[] = [
  'items',
  'destination',
  'payment',
  'review',
]

/**
 * O nome e a linha de apoio de cada etapa. Vive aqui porque o cabeçalho da
 * página e a trilha de progresso contam a mesma etapa de lugares diferentes.
 */
export const COUNTER_STEP_COPY: Record<
  CounterStep,
  { title: string; hint: string }
> = {
  items: { title: 'Itens', hint: 'Confira o que o cliente pediu' },
  destination: { title: 'Destino', hint: 'Como esse pedido sai da loja' },
  payment: { title: 'Pagamento', hint: 'Como o cliente vai pagar' },
  review: { title: 'Revisão', hint: 'Confira e feche a venda' },
}

export const COUNTER_CAPABILITIES = [
  {
    icon: 'shopping-bag',
    title: 'Lançar pedidos',
    description: 'Toque nos produtos para montar o pedido do cliente.',
  },
  {
    icon: 'truck',
    title: 'Escolher o destino',
    description: 'Retirada, consumo no local ou entrega com taxa por zona.',
  },
  {
    icon: 'banknote',
    title: 'Receber na hora',
    description: 'Dinheiro com troco, Pix ou cartão, direto no balcão.',
  },
  {
    icon: 'clipboard',
    title: 'Entregar o comprovante',
    description: 'Baixe o recibo da venda assim que o pedido fechar.',
  },
] as const
