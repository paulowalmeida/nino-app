import type { GuestOrderStatus } from '@custom_types/order/guest-order-status'
import type { OrderCancellation } from '@custom_types/order/order-cancellation'
import {
  toOrderDetails,
  type OrderDetailsSource,
} from '@shared/adapters/orderDetails/orderDetails.adapter'

type MyOrderStatusResponse = OrderDetailsSource & {
  id: string
  orderNumber: number
  status: GuestOrderStatus['status']
  channel: GuestOrderStatus['channel']
  estimatedDeliveryAt: string | null
  createdAt: string
  statusHistory: { status: GuestOrderStatus['status']; createdAt: string }[]
  cancelledBy?: OrderCancellation['by'] | null
  cancelReason?: string | null
}

export const myOrderStatus = (
  order: MyOrderStatusResponse
): GuestOrderStatus => ({
  id: order.id,
  orderNumber: order.orderNumber,
  status: order.status,
  channel: order.channel,
  estimatedDeliveryAt: order.estimatedDeliveryAt,
  createdAt: order.createdAt,
  timeline: order.statusHistory.map(({ status, createdAt }) => ({
    status,
    at: createdAt,
  })),
  cancellation:
    order.status === 'CANCELLED' && order.cancelledBy
      ? { by: order.cancelledBy, reason: order.cancelReason ?? null }
      : null,
  details: toOrderDetails(order),
})
