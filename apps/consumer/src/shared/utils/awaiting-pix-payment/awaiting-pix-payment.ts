import type { GuestOrderStatus } from '@custom_types/order/guest-order-status'

/* WHY: antes do aceite a API não gera cobrança; depois do pagamento o
 * pedido segue sozinho para a cozinha. */
export const isAwaitingPixPayment = (order: GuestOrderStatus | undefined) =>
  order?.status === 'ACCEPTED' &&
  order.details?.paymentMethod === 'PIX_ONLINE' &&
  order.details.paymentStatus === 'PENDING'
