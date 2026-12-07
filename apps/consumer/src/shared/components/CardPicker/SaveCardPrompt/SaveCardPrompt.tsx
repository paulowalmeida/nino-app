import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Heading } from '@nino/ds/components/Heading'
import { Icon } from '@nino/ds/components/Icon'
import { Text } from '@nino/ds/components/Text'
import { mergeClasses } from '@nino/ds/mergeClasses'
import type { CardPicker } from '@custom_types/payment/card-picker.type'

import styles from './SaveCardPrompt.module.css'
import motion from '@styles/motion.module.css'

/* WHY: guardar cartão pede uma conta; o convidado decide aqui, sem perder o
 * cartão que acabou de digitar — ele segue escolhido nos dois casos. */
export const SaveCardPrompt = ({ picker }: { picker: CardPicker }) => (
  <Box className={mergeClasses(styles.saveCardPrompt, motion.riseIn)}>
    <Box className={styles.badge}>
      <Icon name="credit-card" aria-hidden />
    </Box>
    <Heading level={2} size="md" className={styles.title}>
      Quer salvar este cartão?
    </Heading>
    <Text className={styles.body}>
      Crie sua conta em menos de um minuto e, no próximo pedido, é só escolher
      o cartão e pagar.
    </Text>
    <Box className={styles.actions}>
      <Button
        size="lg"
        onClick={() => picker.answerSaveCard(true)}
        className={mergeClasses(styles.action, motion.press)}
      >
        Salvar e criar conta
      </Button>
      <Button
        size="lg"
        variant="ghost"
        onClick={() => picker.answerSaveCard(false)}
        className={styles.action}
      >
        Agora não, usar só neste pedido
      </Button>
    </Box>
  </Box>
)
