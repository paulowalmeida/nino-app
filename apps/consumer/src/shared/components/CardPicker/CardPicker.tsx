import { Alert } from '@nino/ds/components/Alert'
import { Box } from '@nino/ds/components/Box'
import { Skeleton } from '@nino/ds/components/Skeleton'
import type { CardChoice } from '@custom_types/payment/card-choice.type'
import { CardPickerList } from '@shared/components/CardPicker/CardPickerList/CardPickerList'
import { NewCardForm } from '@shared/components/CardPicker/NewCardForm/NewCardForm'
import { SaveCardPrompt } from '@shared/components/CardPicker/SaveCardPrompt/SaveCardPrompt'
import { useCardPicker } from '@shared/hooks/useCardPicker/useCardPicker'

import styles from './CardPicker.module.css'

type CardPickerProps = {
  unitId: string
  confirmLabel: string
  onConfirm: (cardChoice: CardChoice) => void
  /* WHY: sem cartão na lista, voltar do formulário fecha a tela. */
  onCancel?: () => void
  offersSaveToGuest?: boolean
  isConfirming?: boolean
  declineMessage?: string
}

export const CardPicker = ({
  unitId,
  confirmLabel,
  onConfirm,
  onCancel,
  offersSaveToGuest = false,
  isConfirming = false,
  declineMessage,
}: CardPickerProps) => {
  const picker = useCardPicker({ unitId, offersSaveToGuest, onConfirm })

  if (picker.isLoading) {
    return (
      <Box className={styles.cardPicker} aria-busy>
        <Skeleton className={styles.loadingRow} />
        <Skeleton className={styles.loadingRow} />
      </Box>
    )
  }

  return (
    <Box className={styles.cardPicker}>
      {declineMessage && (
        <Alert
          variant="error"
          title="Pagamento não aprovado"
          className={styles.declined}
        >
          {declineMessage}
        </Alert>
      )}

      {picker.view === 'list' && (
        <CardPickerList
          picker={picker}
          confirmLabel={confirmLabel}
          isConfirming={isConfirming}
        />
      )}
      {picker.view === 'form' && (
        <NewCardForm picker={picker} onCancel={onCancel} />
      )}
      {picker.view === 'save-prompt' && <SaveCardPrompt picker={picker} />}
    </Box>
  )
}
