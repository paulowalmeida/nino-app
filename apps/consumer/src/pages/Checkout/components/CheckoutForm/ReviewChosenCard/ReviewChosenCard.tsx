import { Box } from '@nino/ds/components/Box'
import { Text } from '@nino/ds/components/Text'
import { CardBrandMark } from '@shared/components/CardBrandMark/CardBrandMark'
import { useCardChoiceStore } from '@shared/states/card-choice/card-choice.state'
import {
  cardChoiceBrand,
  cardChoiceLast4,
  storedChoiceForUnit,
} from '@utils/card-choices/card-choices'

import styles from './ReviewChosenCard.module.css'

export const ReviewChosenCard = ({ unitId }: { unitId: string }) => {
  const cardChoice = storedChoiceForUnit(
    unitId,
    useCardChoiceStore((state) => state.cardChoice)
  )
  if (!cardChoice) return null

  return (
    <Box direction="row" className={styles.reviewChosenCard}>
      <CardBrandMark brand={cardChoiceBrand(cardChoice)} size="sm" />
      <Text as="span" size="sm" className={styles.last4}>
        •••• {cardChoiceLast4(cardChoice)}
      </Text>
    </Box>
  )
}
