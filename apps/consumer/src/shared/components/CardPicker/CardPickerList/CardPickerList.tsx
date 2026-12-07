import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Icon } from '@nino/ds/components/Icon'
import { Label } from '@nino/ds/components/Label'
import { Text } from '@nino/ds/components/Text'
import { mergeClasses } from '@nino/ds/mergeClasses'
import { CardBrandMark } from '@shared/components/CardBrandMark/CardBrandMark'
import type { CardPicker } from '@custom_types/payment/card-picker.type'
import {
  cardChoiceBrand,
  cardChoiceExpiry,
  cardChoiceId,
  cardChoiceLast4,
} from '@utils/card-choices/card-choices'
import { riseDelay } from '@utils/rise-delay'

import styles from './CardPickerList.module.css'
import motion from '@styles/motion.module.css'

type CardPickerListProps = {
  picker: CardPicker
  confirmLabel: string
  isConfirming: boolean
}

export const CardPickerList = ({
  picker,
  confirmLabel,
  isConfirming,
}: CardPickerListProps) => (
  <Box className={styles.cardPickerList}>
    <Box
      as="ul"
      role="radiogroup"
      aria-label="Seus cartões"
      className={styles.choices}
    >
      {picker.choices.map((choice, index) => {
        const id = cardChoiceId(choice)
        const isSelected = id === picker.selectedId
        return (
          <Box
            as="li"
            key={id}
            className={motion.deal}
            style={riseDelay(index * 60)}
          >
            <Label
              className={mergeClasses(
                styles.choice,
                isSelected && styles.choiceSelected
              )}
            >
              <input
                type="radio"
                name="card-choice"
                value={id}
                checked={isSelected}
                onChange={() => picker.selectCard(id)}
                className={styles.radioInput}
              />
              <CardBrandMark brand={cardChoiceBrand(choice)} />
              <Box className={styles.choiceText}>
                <Text as="span" className={styles.choiceNumber}>
                  •••• {cardChoiceLast4(choice)}
                </Text>
                <Text as="span" size="xs" className={styles.choiceMeta}>
                  {choice.kind === 'typed'
                    ? `Só neste pedido · vence ${cardChoiceExpiry(choice)}`
                    : `Vence ${cardChoiceExpiry(choice)}`}
                </Text>
              </Box>
              <Text as="span" aria-hidden className={styles.radioDot} />
            </Label>
          </Box>
        )
      })}
    </Box>

    <Button
      variant="ghost"
      onClick={picker.startNewCard}
      className={styles.addCard}
    >
      <Icon name="plus" size="sm" aria-hidden />
      Adicionar cartão
    </Button>

    <Box className={styles.confirmBar}>
      <Button
        size="lg"
        onClick={picker.confirm}
        loading={isConfirming}
        loadingIndicator="dots"
        disabled={!picker.selectedId}
        className={mergeClasses(styles.confirmAction, motion.press)}
      >
        {confirmLabel}
      </Button>
    </Box>
  </Box>
)
