import type { UpdateUnitSettingsRequest } from '@shared/types/settings/update-unit-settings-request.type'

/* WHY: os formulários montam o pedido espalhando a configuração carregada,
 * que traz id, unitId e datas; a API recusa campo fora do contrato. */
export const toUpdateUnitSettingsRequest = (
  data: UpdateUnitSettingsRequest
): UpdateUnitSettingsRequest => ({
  isDeliveryEnabled: data.isDeliveryEnabled,
  isPickupEnabled: data.isPickupEnabled,
  isCounterEnabled: data.isCounterEnabled,
  showAddressOnStoreInfo: data.showAddressOnStoreInfo,
  allowGuestOrder: data.allowGuestOrder,
  requireCpf: data.requireCpf,
  minOrderAmount: Number(data.minOrderAmount),
  preparationMinutes: data.preparationMinutes,
  deliveryMinutes: data.deliveryMinutes,
  acceptedPaymentMethods: data.acceptedPaymentMethods,
  cashbackEnabled: data.cashbackEnabled,
  cashbackPercent:
    data.cashbackPercent === undefined
      ? undefined
      : Number(data.cashbackPercent),
  cashbackMinRedeem:
    data.cashbackMinRedeem === undefined
      ? undefined
      : Number(data.cashbackMinRedeem),
  serviceFeeEnabled: data.serviceFeeEnabled,
  serviceFeePercent:
    data.serviceFeePercent === undefined
      ? undefined
      : Number(data.serviceFeePercent),
})
