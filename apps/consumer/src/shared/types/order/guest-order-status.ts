import type { OrderCancellation } from './order-cancellation'
import type { OrderChannel } from './order-channel'
import type { OrderDetails } from './order-details'
import type { OrderStatus } from './order-status'
import type { OrderTimelineEntry } from './order-timeline-entry'

export type GuestOrderStatus = {
  id: string
  orderNumber: number
  status: OrderStatus
  /** Ausente enquanto o endpoint público não expõe o canal do pedido. */
  channel?: OrderChannel
  estimatedDeliveryAt: string | null
  createdAt: string
  timeline: OrderTimelineEntry[]
  /** Mensagem opcional publicada pela loja para este pedido. */
  storeMessage?: string | null
  /** Presente só em pedido cancelado. */
  cancellation?: OrderCancellation | null
  /** Comanda do pedido; vem tanto do cliente logado quanto do visitante com token. */
  details?: OrderDetails
}
