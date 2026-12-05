import type { UnitSettings } from '@shared/types/settings/unit-settings.type'

export const serviceRulesSettingsMock = {
  isDeliveryEnabled: true,
  isPickupEnabled: false,
  isCounterEnabled: true,
  showAddressOnStoreInfo: true,
  allowGuestOrder: true,
  requireCpf: true,
  minOrderAmount: 25,
  preparationMinutes: 35,
  deliveryMinutes: 15,
  acceptedPaymentMethods: ['PIX_ON_DELIVERY' as const],
  cashbackEnabled: false,
  cashbackPercent: 0,
  cashbackMinRedeem: 0,
  cashbackExpiresInDays: null,
  serviceFeeEnabled: false,
  serviceFeePercent: 10,
} satisfies UnitSettings
