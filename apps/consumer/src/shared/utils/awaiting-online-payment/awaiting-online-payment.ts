import type { GuestOrderStatus } from '@custom_types/order/guest-order-status'
import { ONLINE_PAYMENT_METHODS } from '@constants/online-payment-methods'

/* WHY: pedido pago online só chega à loja depois de pago; até lá ele fica
 * PENDING e o cliente paga na tela de pagamento. */
export const isAwaitingOnlinePayment = (order: GuestOrderStatus | undefined) =>
  order?.status === 'PENDING' &&
  !!order.details &&
  ONLINE_PAYMENT_METHODS.includes(order.details.paymentMethod) &&
  order.details.paymentStatus === 'PENDING'
