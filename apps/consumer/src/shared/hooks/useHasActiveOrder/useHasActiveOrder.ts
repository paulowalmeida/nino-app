import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'
import { useGuestOrders } from '@shared/hooks/useGuestOrders/useGuestOrders'
import { useMyOrders } from '@shared/hooks/useMyOrders/useMyOrders'
import { isTerminal } from '@utils/order-journey'

/**
 * Há algo para acompanhar nesta loja? Pedido em andamento acende; pedido
 * encerrado só acende até o cliente ver o desfecho (lastSeenEventAt alcança
 * terminalAt). Quem tem sessão conta pelos pedidos da conta ainda abertos.
 */
export const useHasActiveOrder = (slug: string | undefined): boolean => {
  const { consumer } = useConsumerSession()
  const guestOrders = useGuestOrders(slug)
  const { data: myOrders } = useMyOrders(!!consumer)

  const hasGuestNews = guestOrders.some(
    ({ terminalAt, lastSeenEventAt }) =>
      !terminalAt ||
      !lastSeenEventAt ||
      Date.parse(lastSeenEventAt) < Date.parse(terminalAt)
  )

  return (
    hasGuestNews || (myOrders ?? []).some((order) => !isTerminal(order.status))
  )
}
