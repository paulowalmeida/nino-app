import type { CreateGuestOrderRequest } from '@custom_types/order/create-guest-order-request'
import type { CreateConsumerOrderRequest } from '@custom_types/order/create-consumer-order-request'
import type { GuestOrderCreatedResponse } from '@custom_types/order/guest-order-created-response'
import type { OrderCreatedResponse } from '@custom_types/order/order-created-response'
import type { GuestOrderStatus } from '@custom_types/order/guest-order-status'
import type { MyOrder } from '@custom_types/order/my-order'
import type { OrderPixCharge } from '@custom_types/order/order-pix-charge.type'
import type { OrderCardCharge } from '@custom_types/payment/order-card-charge.type'
import type { PayOrderWithCardRequest } from '@custom_types/payment/pay-order-with-card-request.type'
import { guestOrderStatus } from '@shared/adapters/guestOrderStatus/guestOrderStatus.adapter'
import { myOrderStatus } from '@shared/adapters/myOrderStatus/myOrderStatus.adapter'
import { api } from '@shared/services/http/http.service'

/** Pedido sem conta — o único jeito de comprar até o login do cliente existir. */
export const orderService = {
  createMine: (
    data: CreateConsumerOrderRequest,
    idempotencyKey: string
  ): Promise<OrderCreatedResponse> =>
    api.create<CreateConsumerOrderRequest, OrderCreatedResponse>(
      'my/orders',
      data,
      { headers: { 'Idempotency-Key': idempotencyKey } }
    ),
  createGuest: (
    data: CreateGuestOrderRequest,
    idempotencyKey: string
  ): Promise<GuestOrderCreatedResponse> =>
    api.create<CreateGuestOrderRequest, GuestOrderCreatedResponse>(
      'orders/guest',
      data,
      { headers: { 'Idempotency-Key': idempotencyKey } }
    ),
  getGuestStatus: async (
    orderId: string,
    token: string
  ): Promise<GuestOrderStatus> => {
    const order = await api.get<Parameters<typeof guestOrderStatus>[0]>(
      `orders/guest/${orderId}/status`,
      { headers: { 'x-guest-order-token': token } }
    )
    return guestOrderStatus(order)
  },
  // WHY: idempotente na API; repetir devolve o mesmo QR enquanto ele vale.
  resolveGuestPixCharge: (
    orderId: string,
    token: string
  ): Promise<OrderPixCharge> =>
    api.create<Record<string, never>, OrderPixCharge>(
      `orders/guest/${orderId}/payment/pix`,
      {},
      { headers: { 'x-guest-order-token': token } }
    ),
  resolveMyPixCharge: (orderId: string): Promise<OrderPixCharge> =>
    api.create<Record<string, never>, OrderPixCharge>(
      `my/orders/${orderId}/payment/pix`,
      {}
    ),
  // WHY: síncrono; recusa volta como 422 com a mensagem do emissor.
  payGuestWithCard: (
    orderId: string,
    token: string,
    data: PayOrderWithCardRequest
  ): Promise<OrderCardCharge> =>
    api.create<PayOrderWithCardRequest, OrderCardCharge>(
      `orders/guest/${orderId}/payment/card`,
      data,
      { headers: { 'x-guest-order-token': token } }
    ),
  payMineWithCard: (
    orderId: string,
    data: PayOrderWithCardRequest
  ): Promise<OrderCardCharge> =>
    api.create<PayOrderWithCardRequest, OrderCardCharge>(
      `my/orders/${orderId}/payment/card`,
      data
    ),
  listMine: async (): Promise<MyOrder[]> => {
    const page = await api.get<{ data: MyOrder[] }>('my/orders')
    return page.data
  },
  getMyStatus: async (orderId: string): Promise<GuestOrderStatus> => {
    const order = await api.get<Parameters<typeof myOrderStatus>[0]>(
      `my/orders/${orderId}`
    )
    return myOrderStatus(order)
  },
}
