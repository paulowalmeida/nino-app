import { useParams } from 'react-router'

import { useGuestOrderStatus } from '@hooks/useGuestOrderStatus/useGuestOrderStatus'
import { useOrderPixCharge } from '@pages/order-payment/hooks/useOrderPixCharge/useOrderPixCharge'
import { usePaymentOrderToken } from '@pages/order-payment/hooks/usePaymentOrderToken/usePaymentOrderToken'
import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'
import { isAwaitingPixPayment } from '@utils/awaiting-pix-payment/awaiting-pix-payment'
import { orderPath } from '@utils/order-path/order-path'
import { resolveBackHref } from '@utils/resolve-back-href'

/* WHY: esta tela só existe enquanto o Pix está em aberto. Pago, vencido ou
 * sem acesso, quem decide o que mostrar é o acompanhamento. */
export const useOrderPaymentFacade = () => {
  const { slug: pathSlug, orderId } = useParams()
  const token = usePaymentOrderToken(orderId, pathSlug)
  const { consumer, isPending: isSessionPending } = useConsumerSession()
  const canAsk = !!token || !!consumer
  const { data: order, isPending: isOrderPending } = useGuestOrderStatus(
    orderId,
    token,
    !!consumer
  )
  const pixPayment = useOrderPixCharge(orderId, token, order)
  const isResolving = isSessionPending || (canAsk && isOrderPending)

  return {
    backHref: resolveBackHref(pathSlug),
    trackingHref: orderPath(pathSlug, orderId ?? ''),
    orderNumber: order?.orderNumber,
    leaveForTracking: !isResolving && !isAwaitingPixPayment(order),
    paid: order?.details?.paymentStatus === 'PAID',
    ...pixPayment,
  }
}
