import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@constants/query-keys'
import type { GuestOrderStatus } from '@custom_types/order/guest-order-status'
import { orderService } from '@shared/services/order/order.service'
import { isAwaitingOnlinePayment } from '@utils/awaiting-online-payment/awaiting-online-payment'

const TERMINAL = new Set(['DELIVERED', 'COMPLETED', 'CANCELLED'])
const STATUS_POLL_MS = 10000
/* WHY: quem acabou de pagar o Pix está olhando a tela esperando a baixa. */
const ONLINE_PAYMENT_POLL_MS = 3000

/**
 * Reconsulta o status a cada 10s até o pedido chegar a um estado final.
 *
 * Duas portas para o mesmo dado: com token de acompanhamento (o link que
 * chegou no WhatsApp) ou pela sessão do cliente logado, que abre o próprio
 * pedido a partir do histórico — lá não existe token nenhum para carregar.
 */
export const useGuestOrderStatus = (
  orderId: string | undefined,
  token: string | undefined,
  hasSession = false
) =>
  useQuery<GuestOrderStatus>({
    queryKey: queryKeys.guestOrder.byId(orderId ?? ''),
    queryFn: () =>
      token
        ? orderService.getGuestStatus(orderId as string, token)
        : orderService.getMyStatus(orderId as string),
    enabled: !!orderId && (!!token || hasSession),
    refetchInterval: ({ state: { data } }) => {
      if (data && TERMINAL.has(data.status)) return false
      return isAwaitingOnlinePayment(data) ? ONLINE_PAYMENT_POLL_MS : STATUS_POLL_MS
    },
  })
