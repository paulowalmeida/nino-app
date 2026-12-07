import { useState } from 'react'

import type { SavedCard } from '@custom_types/payment/saved-card.type'
import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Icon } from '@nino/ds/components/Icon'
import { Text } from '@nino/ds/components/Text'
import { toast } from '@nino/ds/components/Toast'
import { mergeClasses } from '@nino/ds/mergeClasses'
import { CardBrandMark } from '@shared/components/CardBrandMark/CardBrandMark'
import { useAccountPaymentFacade } from '@pages/AccountPayment/facades/useAccountPaymentFacade/useAccountPaymentFacade'
import {
  cardBrandName,
  savedCardExpiryLabel,
} from '@utils/saved-card-label/saved-card-label'

import { riseDelay } from '@utils/rise-delay'

import styles from './SavedCardTile.module.css'
import motion from '@styles/motion.module.css'

type SavedCardTileProps = {
  card: SavedCard
  entranceOrder: number
}

/* WHY: o cartão desenhado como o objeto que a pessoa tem na carteira — ela
 * reconhece pela bandeira e pelo final, não por uma linha de tabela. */
export const SavedCardTile = ({ card, entranceOrder }: SavedCardTileProps) => {
  const { removeSavedCard, removingCardId } = useAccountPaymentFacade()
  const [isConfirming, setIsConfirming] = useState(false)
  const isRemoving = removingCardId === card.id

  const handleConfirmRemove = () =>
    removeSavedCard(card.id, {
      onSuccess: () => toast.success('Cartão removido.'),
      onError: () => toast.error('Não deu para remover agora.'),
    })

  return (
    <Box
      as="li"
      className={mergeClasses(styles.savedCardTile, motion.deal)}
      style={riseDelay(entranceOrder * 80)}
    >
      <Box
        className={mergeClasses(
          styles.cardFace,
          isRemoving && styles.cardFaceLeaving
        )}
        aria-label={`${cardBrandName(card.brand)} terminado em ${card.last4}`}
        role="img"
      >
        <Box direction="row" className={styles.cardTop}>
          <Icon name="card-chip" className={styles.chip} />
          <CardBrandMark brand={card.brand} className={styles.brand} />
        </Box>
        <Text as="span" className={styles.number}>
          •••• •••• •••• {card.last4}
        </Text>
        <Box direction="row" className={styles.cardBottom}>
          <Text as="span" className={styles.holder}>
            {card.holderName}
          </Text>
          <Text as="span" className={styles.expiry}>
            {savedCardExpiryLabel(card)}
          </Text>
        </Box>
      </Box>

      {isConfirming ? (
        <Box className={mergeClasses(styles.confirm, motion.unroll)}>
          <Text className={styles.confirmText}>Remover este cartão?</Text>
          <Box direction="row" className={styles.confirmActions}>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className={motion.press}
              onClick={() => setIsConfirming(false)}
            >
              Manter
            </Button>
            <Button
              type="button"
              variant="danger"
              size="sm"
              loading={isRemoving}
              className={motion.press}
              onClick={handleConfirmRemove}
            >
              Remover
            </Button>
          </Box>
        </Box>
      ) : (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={mergeClasses(styles.removeAction, motion.press)}
          onClick={() => setIsConfirming(true)}
        >
          <Icon name="trash-2" size="sm" aria-hidden />
          Remover
        </Button>
      )}
    </Box>
  )
}
