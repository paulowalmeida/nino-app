import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@constants/query-keys'
import type { GuestOrderStatus } from '@custom_types/order/guest-order-status'
import type { OrderPixCharge } from '@custom_types/order/order-pix-charge.type'
import { orderService } from '@shared/services/order/order.service'
import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'
import { isAwaitingOnlinePayment } from '@utils/awaiting-online-payment/awaiting-online-payment'

/* WHY: a baixa chega pelo status do pedido, não por esta consulta; por
 * isso ela não reconsulta sozinha. O QR vale até `expiresAt`. */
export const useOrderPixCharge = (
  orderId: string | undefined,
  token: string | undefined,
  order: GuestOrderStatus | undefined
) => {
  const { consumer } = useConsumerSession()
  const canPay = !!token || consumer !== null
  const awaitingPix =
    !!orderId &&
    canPay &&
    isAwaitingOnlinePayment(order) &&
    order?.details?.paymentMethod === 'PIX_ONLINE'
  const {
    data: pixCharge,
    isPending,
    isError,
    refetch,
  } = useQuery<OrderPixCharge>({
    queryKey: queryKeys.guestOrder.pixCharge(orderId ?? ''),
    queryFn: () =>
      token
        ? orderService.resolveGuestPixCharge(orderId as string, token)
        : orderService.resolveMyPixCharge(orderId as string),
    enabled: awaitingPix,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    retry: 1,
  })

  return {
    awaitingPix,
    pixCharge,
    isPixPending: isPending,
    isPixError: isError,
    retryPixCharge: refetch,
  }
}
