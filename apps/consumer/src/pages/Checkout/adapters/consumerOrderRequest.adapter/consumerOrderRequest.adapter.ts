import type { CartLine } from '@custom_types/cart/cart-line'
import type { CheckoutFormValues } from '@pages/checkout/types/checkout/CheckoutFormValues.type'
import type { CreateConsumerOrderRequest } from '@custom_types/order/create-consumer-order-request'
import type { OrderPromotionsRequest } from '@custom_types/order/order-promotions-request.type'
import type { Store } from '@custom_types/store/store'
import { toE164 } from '@utils/phone'
import { orderItemsRequest } from '@pages/checkout/adapters/orderItemsRequest.adapter/orderItemsRequest.adapter'

export const consumerOrderRequest = (
  values: CheckoutFormValues,
  store: Store,
  cartLines: CartLine[],
  promotions: OrderPromotionsRequest = {},
  contactPhoneRequired = false
): CreateConsumerOrderRequest => ({
  unitId: store.id,
  channel: values.channel,
  deliveryAddressId:
    values.channel === 'DELIVERY' ? values.deliveryAddressId : undefined,
  deliveryZoneId:
    values.channel === 'DELIVERY' ? values.deliveryZoneId : undefined,
  paymentMethod: values.paymentMethod,
  changeFor: values.paymentMethod === 'CASH' ? values.changeFor : undefined,
  ...promotions,
  items: orderItemsRequest(cartLines),
  ...(contactPhoneRequired && { guestPhone: toE164(values.guestPhone) }),
  ...(values.paymentMethod === 'PIX_ONLINE' &&
    values.guestCpf && { guestCpf: values.guestCpf }),
})
