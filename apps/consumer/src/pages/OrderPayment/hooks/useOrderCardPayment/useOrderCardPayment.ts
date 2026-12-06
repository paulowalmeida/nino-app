import { useMutation, useQueryClient } from '@tanstack/react-query'

import { queryKeys } from '@constants/query-keys'
import type { PayOrderWithCardRequest } from '@custom_types/payment/pay-order-with-card-request.type'
import { orderService } from '@shared/services/order/order.service'

/* WHY: aprovado, a baixa chega pelo status do pedido; reconsultar ele é o
 * que leva o cliente ao acompanhamento. */
export const useOrderCardPayment = (
  orderId: string | undefined,
  token: string | undefined
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: PayOrderWithCardRequest) =>
      token
        ? orderService.payGuestWithCard(orderId as string, token, request)
        : orderService.payMineWithCard(orderId as string, request),
    onSuccess: (cardCharge) => {
      if (cardCharge.isCardSaved) {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.mySavedCards.all,
        })
      }
      return queryClient.invalidateQueries({
        queryKey: queryKeys.guestOrder.byId(orderId ?? ''),
      })
    },
  })
}
