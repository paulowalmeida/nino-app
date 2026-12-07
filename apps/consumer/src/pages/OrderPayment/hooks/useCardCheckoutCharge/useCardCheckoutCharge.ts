import { useCallback, useEffect } from 'react'

import type { CardChoice } from '@custom_types/payment/card-choice.type'
import { cardChargeRequest } from '@pages/order-payment/adapters/card-charge-request/card-charge-request.adapter'
import { useOrderCardPayment } from '@pages/order-payment/hooks/useOrderCardPayment/useOrderCardPayment'
import { useCardChoiceStore } from '@shared/states/card-choice/card-choice.state'
import { storedChoiceForUnit } from '@utils/card-choices/card-choices'

// WHY: fora do componente para sobreviver a remontagem (StrictMode, navegação);
// um ref por instância deixou o mesmo pedido ser cobrado quatro vezes.
const autoChargedOrderIds = new Set<string>()

/* WHY: o cartão foi escolhido no checkout; aqui ele é cobrado sozinho, uma
 * vez por pedido, enquanto a tela mostra "Validando pagamento". O cartão
 * digitado sai da memória depois da cobrança, aprovada ou não. */
export const useCardCheckoutCharge = (
  orderId: string | undefined,
  token: string | undefined,
  unitId: string | undefined
) => {
  const cardPayment = useOrderCardPayment(orderId, token)
  const storedChoice = useCardChoiceStore((state) => state.cardChoice)
  const forgetCard = useCardChoiceStore((state) => state.forgetCard)
  const cardChoice = unitId ? storedChoiceForUnit(unitId, storedChoice) : null

  const { mutate } = cardPayment

  const payWithCard = useCallback(
    (choice: CardChoice) =>
      mutate(cardChargeRequest(choice), {
        onSettled: () => {
          if (choice.kind === 'typed') forgetCard()
        },
      }),
    [mutate, forgetCard]
  )

  useEffect(() => {
    if (!orderId || !cardChoice || autoChargedOrderIds.has(orderId)) return
    autoChargedOrderIds.add(orderId)
    payWithCard(cardChoice)
  }, [orderId, cardChoice, payWithCard])

  const awaitsAutoCharge =
    !!orderId && !!cardChoice && !autoChargedOrderIds.has(orderId)

  return {
    isValidatingCard:
      cardPayment.isPending ||
      cardPayment.isSuccess ||
      (cardPayment.isIdle && awaitsAutoCharge),
    cardDeclineMessage: cardPayment.error?.message,
    isPayingWithCard: cardPayment.isPending,
    payWithCard,
  }
}
