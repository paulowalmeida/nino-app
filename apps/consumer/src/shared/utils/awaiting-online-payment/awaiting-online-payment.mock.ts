import type { GuestOrderStatus } from '@custom_types/order/guest-order-status'
import type { OrderDetails } from '@custom_types/order/order-details'

const pixDetails = {
  paymentMethod: 'PIX_ONLINE',
  paymentStatus: 'PENDING',
} as OrderDetails

export const awaitingOnlinePaymentOrderMock = {
  id: 'order-1',
  orderNumber: 42,
  status: 'PENDING',
  estimatedDeliveryAt: null,
  createdAt: '2026-12-05T12:00:00.000Z',
  timeline: [],
  details: pixDetails,
} satisfies GuestOrderStatus
