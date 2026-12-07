import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Text } from '@nino/ds/components/Text'

import styles from './CheckoutCardChoice.module.css'

type CheckoutCardChoiceProps = {
  onPickerOpenChange: (open: boolean) => void
  error?: string
}

/* WHY: com cartão escolhido, ele aparece na própria opção de pagamento;
 * este bloco só existe para quem fechou a lista sem escolher. */
export const CheckoutCardChoice = ({
  onPickerOpenChange,
  error,
}: CheckoutCardChoiceProps) => (
  <Box className={styles.emptyChoice}>
    <Button
      variant="outline"
      onClick={() => onPickerOpenChange(true)}
      className={styles.chooseAction}
    >
      Escolher cartão
    </Button>
    {error && (
      <Text as="p" size="sm" role="alert" className={styles.error}>
        {error}
      </Text>
    )}
  </Box>
)
