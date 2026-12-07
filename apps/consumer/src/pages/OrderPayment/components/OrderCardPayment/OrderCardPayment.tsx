import { CardPicker } from '@shared/components/CardPicker/CardPicker'
import { PaymentValidating } from '@pages/order-payment/components/PaymentValidating/PaymentValidating'
import { useCardCheckoutCharge } from '@pages/order-payment/hooks/useCardCheckoutCharge/useCardCheckoutCharge'
import { brl } from '@utils/money/money'

type OrderCardPaymentProps = {
  orderId: string | undefined
  token: string | undefined
  unitId: string | undefined
  totalAmount: string | undefined
}

/* WHY: o cartão escolhido no checkout é cobrado sozinho ao chegar aqui.
 * Recusado, a lista de cartões volta com o motivo para tentar outro. */
export const OrderCardPayment = ({
  orderId,
  token,
  unitId,
  totalAmount,
}: OrderCardPaymentProps) => {
  const { isValidatingCard, cardDeclineMessage, isPayingWithCard, payWithCard } =
    useCardCheckoutCharge(orderId, token, unitId)

  if (isValidatingCard || !unitId) return <PaymentValidating />

  return (
    <CardPicker
      unitId={unitId}
      confirmLabel={`Pagar ${totalAmount ? brl(totalAmount) : ''}`.trim()}
      onConfirm={payWithCard}
      isConfirming={isPayingWithCard}
      declineMessage={cardDeclineMessage}
    />
  )
}
