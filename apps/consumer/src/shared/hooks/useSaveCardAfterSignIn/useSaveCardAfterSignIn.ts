import { useEffect, useRef } from 'react'

import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'
import { useSaveMyCard } from '@shared/hooks/useSaveMyCard/useSaveMyCard'
import { useCardChoiceStore } from '@shared/states/card-choice/card-choice.state'

/* WHY: o convidado que quis guardar o cartão foi criar a conta; ao voltar
 * logado, o cartão digitado é salvo na loja e segue escolhido. Se o Asaas
 * recusar o cadastro, o cartão vale ao menos para este pedido. */
export const useSaveCardAfterSignIn = () => {
  const { consumer } = useConsumerSession()
  const cardChoice = useCardChoiceStore((state) => state.cardChoice)
  const chooseCard = useCardChoiceStore((state) => state.chooseCard)
  const { mutate: saveMyCard } = useSaveMyCard()
  const isSaving = useRef(false)

  useEffect(() => {
    const isWaitingSignIn =
      cardChoice?.kind === 'typed' && cardChoice.saveAfterSignIn
    if (!consumer || !isWaitingSignIn || isSaving.current) return
    isSaving.current = true
    saveMyCard(
      {
        unitId: cardChoice.unitId,
        card: cardChoice.card,
      },
      {
        onSuccess: (savedCard) =>
          chooseCard({ kind: 'saved', unitId: cardChoice.unitId, card: savedCard }),
        onError: () => chooseCard({ ...cardChoice, saveAfterSignIn: false }),
        onSettled: () => {
          isSaving.current = false
        },
      }
    )
  }, [consumer, cardChoice, chooseCard, saveMyCard])
}
