import { useParams } from 'react-router'

import { useGuestOrderStatus } from '@hooks/useGuestOrderStatus/useGuestOrderStatus'
import { useCardPaymentForm } from '@pages/order-payment/hooks/useCardPaymentForm/useCardPaymentForm'
import { useOrderPixCharge } from '@pages/order-payment/hooks/useOrderPixCharge/useOrderPixCharge'
import { usePaymentCountdown } from '@pages/order-payment/hooks/usePaymentCountdown/usePaymentCountdown'
import { usePaymentOrderToken } from '@pages/order-payment/hooks/usePaymentOrderToken/usePaymentOrderToken'
import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'
import { useMySavedCards } from '@shared/hooks/useMySavedCards/useMySavedCards'
import { useStore } from '@shared/hooks/useStore/useStore'
import { isAwaitingOnlinePayment } from '@utils/awaiting-online-payment/awaiting-online-payment'
import { orderPath } from '@utils/order-path/order-path'
import { resolveBackHref } from '@utils/resolve-back-href'
import { resolveSlug } from '@utils/resolve-slug'

/* WHY: esta tela só existe enquanto o pagamento online está em aberto.
 * Pago, vencido ou sem acesso, quem decide o que mostrar é o acompanhamento. */
export const useOrderPaymentFacade = () => {
  const { slug: pathSlug, orderId } = useParams()
  const token = usePaymentOrderToken(orderId, pathSlug)
  const { consumer, isPending: isSessionPending } = useConsumerSession()
  const { store } = useStore(resolveSlug(pathSlug) ?? undefined)
  const canAsk = !!token || !!consumer
  const { data: order, isPending: isOrderPending } = useGuestOrderStatus(
    orderId,
    token,
    !!consumer
  )
  const savedCards = useMySavedCards(store?.id, !!consumer)
  const pixPayment = useOrderPixCharge(orderId, token, order)
  const cardPayment = useCardPaymentForm(orderId, token, order, savedCards.data)
  const countdown = usePaymentCountdown(order?.createdAt)
  const isResolving = isSessionPending || (canAsk && isOrderPending)

  return {
    backHref: resolveBackHref(pathSlug),
    trackingHref: orderPath(pathSlug, orderId ?? ''),
    orderNumber: order?.orderNumber,
    totalAmount: order?.details?.totalAmount,
    paymentMethod: order?.details?.paymentMethod,
    leaveForTracking: !isResolving && !isAwaitingOnlinePayment(order),
    paid: order?.details?.paymentStatus === 'PAID',
    savedCards: savedCards.data ?? [],
    countdown,
    ...pixPayment,
    ...cardPayment,
  }
}
