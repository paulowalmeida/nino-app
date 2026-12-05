import type { PaymentMethod } from '@shared/types/order/payment-method'
import type { CashbackDraft } from '@shared/types/settings/cashback-draft'
import type { ServiceRulesDraft } from '@shared/types/settings/service-rules-draft'

export const SERVICE_RULES_CHANNELS: {
  key: 'isDeliveryEnabled' | 'isPickupEnabled' | 'isCounterEnabled'
  label: string
  hint: string
}[] = [
  {
    key: 'isDeliveryEnabled',
    label: 'Entrega',
    hint: 'A loja leva o pedido até o cliente.',
  },
  {
    key: 'isPickupEnabled',
    label: 'Retirada',
    hint: 'O cliente pede pelo app e busca na loja.',
  },
  {
    key: 'isCounterEnabled',
    label: 'Balcão',
    hint: 'Alguém da equipe registra o pedido no painel.',
  },
]

export const SERVICE_RULES_METHODS: PaymentMethod[] = [
  'PIX_ONLINE',
  'CREDIT_CARD_ONLINE',
  'PIX_ON_DELIVERY',
  'CREDIT_CARD_ON_DELIVERY',
  'DEBIT_CARD_ON_DELIVERY',
  'CASH',
]

export const EMPTY_SERVICE_RULES_DRAFT: ServiceRulesDraft = {
  isDeliveryEnabled: true,
  isPickupEnabled: false,
  isCounterEnabled: false,
  showAddressOnStoreInfo: true,
  allowGuestOrder: true,
  requireCpf: false,
  minOrderAmount: '0',
  preparationMinutes: '30',
  deliveryMinutes: '0',
  acceptedPaymentMethods: [],
}

export const EMPTY_CASHBACK_DRAFT: CashbackDraft = {
  cashbackEnabled: false,
  cashbackPercent: '0',
  cashbackMinRedeem: '0,00',
}
