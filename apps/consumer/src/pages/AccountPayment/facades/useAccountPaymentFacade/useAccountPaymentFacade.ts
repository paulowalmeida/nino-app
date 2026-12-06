import { useParams } from 'react-router'

import { useRemoveSavedCard } from '@pages/AccountPayment/hooks/useRemoveSavedCard/useRemoveSavedCard'
import { useMySavedCards } from '@shared/hooks/useMySavedCards/useMySavedCards'
import { useStore } from '@shared/hooks/useStore/useStore'
import { resolveSlug } from '@utils/resolve-slug'

/* WHY: o cartão salvo vale só na loja em que foi salvo; a lista é sempre a
 * da loja aberta. */
export const useAccountPaymentFacade = () => {
  const { slug: pathSlug } = useParams()
  const { store } = useStore(resolveSlug(pathSlug) ?? undefined)
  const savedCards = useMySavedCards(store?.id, true)
  const removeSavedCard = useRemoveSavedCard()

  return {
    savedCards: savedCards.data ?? [],
    isSavedCardsPending: savedCards.isPending,
    removeSavedCard: removeSavedCard.mutate,
    removingCardId: removeSavedCard.isPending
      ? removeSavedCard.variables
      : undefined,
  }
}
