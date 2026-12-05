import type { GuestOrderStatus } from '@custom_types/order/guest-order-status'

/* WHY: o pedido Pix só chega à loja depois de pago; até lá ele fica
 * PENDING e o cliente paga pelo QR. */
export const isAwaitingPixPayment = (order: GuestOrderStatus | undefined) =>
  order?.status === 'PENDING' &&
  order.details?.paymentMethod === 'PIX_ONLINE' &&
  order.details.paymentStatus === 'PENDING'
