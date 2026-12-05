import type { IconName } from '@nino/ds/components/Icon'
import type { OrderChannel } from '@shared/types/order/order-channel'
import type { OrderStatusEntry } from '@shared/types/order/order-status-entry'
import type { OrderStatusKey } from '@shared/types/order/order-status-key'
import type { PaymentMethod } from '@shared/types/order/payment-method'
import type { PaymentStatus } from '@shared/types/order/payment-status'

/**
 * The panel speaks the kitchen's language, not the database's. Every label
 * below is what someone would say out loud on the floor.
 */
export const STATUS_LABEL = {
  PENDING: 'esperando aceite',
  ACCEPTED: 'confirmado',
  PREPARING: 'na cozinha',
  OUT_FOR_DELIVERY: 'na rua',
  READY_FOR_PICKUP: 'no balcão',
  DELIVERED: 'entregue',
  COMPLETED: 'retirado',
  CANCELLED: 'cancelado',
} as const satisfies Readonly<Record<OrderStatusKey, string>>

export const CHANNEL_LABEL = {
  DELIVERY: 'Delivery',
  PICKUP: 'Retirada',
  COUNTER: 'Balcão',
  TABLE_TAB: 'Comanda',
} as const satisfies Readonly<Record<OrderChannel, string>>

export const PAYMENT_METHOD_LABEL = {
  PIX_ONLINE: 'Pix online',
  CREDIT_CARD_ONLINE: 'Crédito online',
  PIX_ON_DELIVERY: 'Pix na entrega',
  CREDIT_CARD_ON_DELIVERY: 'Crédito na entrega',
  DEBIT_CARD_ON_DELIVERY: 'Débito na entrega',
  CASH: 'Dinheiro',
} as const satisfies Readonly<Record<PaymentMethod, string>>

/** Cobrados pelo processador no app do cliente; a equipe não lança no balcão. */
export const ONLINE_PAYMENT_METHODS: readonly PaymentMethod[] = [
  'PIX_ONLINE',
  'CREDIT_CARD_ONLINE',
]

export const PAYMENT_METHOD_LABEL_BY_CHANNEL = {
  DELIVERY: PAYMENT_METHOD_LABEL,
  PICKUP: {
    ...PAYMENT_METHOD_LABEL,
    PIX_ON_DELIVERY: 'Pix',
    CREDIT_CARD_ON_DELIVERY: 'Crédito',
    DEBIT_CARD_ON_DELIVERY: 'Débito',
  },
  COUNTER: {
    ...PAYMENT_METHOD_LABEL,
    PIX_ON_DELIVERY: 'Pix',
    CREDIT_CARD_ON_DELIVERY: 'Crédito',
    DEBIT_CARD_ON_DELIVERY: 'Débito',
  },
  TABLE_TAB: {
    ...PAYMENT_METHOD_LABEL,
    PIX_ON_DELIVERY: 'Pix',
    CREDIT_CARD_ON_DELIVERY: 'Crédito',
    DEBIT_CARD_ON_DELIVERY: 'Débito',
  },
} as const satisfies Readonly<
  Record<OrderChannel, Readonly<Record<PaymentMethod, string>>>
>

export const PAYMENT_METHOD_ICON = {
  PIX_ONLINE: 'payment-pix',
  CREDIT_CARD_ONLINE: 'payment-card',
  PIX_ON_DELIVERY: 'payment-pix',
  CREDIT_CARD_ON_DELIVERY: 'payment-card',
  DEBIT_CARD_ON_DELIVERY: 'payment-card',
  CASH: 'payment-cash',
} as const satisfies Readonly<Record<PaymentMethod, IconName>>

export const PAYMENT_STATUS_LABEL = {
  PENDING: 'a receber',
  PAID: 'pago',
  FAILED: 'falhou',
  REFUNDED: 'estornado',
  CANCELLED: 'cancelado',
} as const satisfies Readonly<Record<PaymentStatus, string>>

/** Descending bars: the list arrives sorted, and the skeleton says so too. */
export const ORDER_TIMELINE_REALM_LABEL = {
  OPERATIONAL: 'pela loja',
  BACKOFFICE: 'pelo suporte',
  CONSUMER: 'pelo cliente',
  GUEST: 'pelo cliente',
} as const satisfies Readonly<
  Record<OrderStatusEntry['changedByRealm'], string>
>
