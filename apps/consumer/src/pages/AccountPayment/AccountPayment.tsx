import { Box } from '@nino/ds/components/Box'
import { SavedCardsEmptyState } from '@pages/AccountPayment/components/SavedCardsEmptyState/SavedCardsEmptyState'
import { SavedCardsHeader } from '@pages/AccountPayment/components/SavedCardsHeader/SavedCardsHeader'
import { SavedCardTile } from '@pages/AccountPayment/components/SavedCardTile/SavedCardTile'
import { useAccountPaymentFacade } from '@pages/AccountPayment/facades/useAccountPaymentFacade/useAccountPaymentFacade'
import { SavedCardsSkeleton } from '@pages/AccountPayment/skeletons/SavedCardsSkeleton/SavedCardsSkeleton'

import styles from './AccountPayment.module.css'

export const AccountPayment = () => {
  const { savedCards, isSavedCardsPending } = useAccountPaymentFacade()

  return (
    <Box>
      <SavedCardsHeader />
      {isSavedCardsPending ? (
        <SavedCardsSkeleton />
      ) : savedCards.length === 0 ? (
        <SavedCardsEmptyState />
      ) : (
        <Box as="ul" className={styles.savedCardsList}>
          {savedCards.map((card, index) => (
            <SavedCardTile key={card.id} card={card} entranceOrder={index} />
          ))}
        </Box>
      )}
    </Box>
  )
}
