import { Box } from '@nino/ds/components/Box'
import { Heading } from '@nino/ds/components/Heading'
import { Icon } from '@nino/ds/components/Icon'
import { Text } from '@nino/ds/components/Text'
import { mergeClasses } from '@nino/ds/mergeClasses'

import styles from './PaymentValidating.module.css'
import motion from '@styles/motion.module.css'

/* WHY: a autorização do cartão leva alguns segundos; o pulso mostra que o
 * banco está respondendo e pede para não fechar a tela no meio. */
export const PaymentValidating = () => (
  <Box
    role="status"
    aria-live="polite"
    className={mergeClasses(styles.paymentValidating, motion.riseIn)}
  >
    <Box className={styles.signal} aria-hidden>
      <Box className={styles.ring} />
      <Box className={mergeClasses(styles.ring, styles.ringLate)} />
      <Box className={styles.core}>
        <Icon name="credit-card" />
      </Box>
    </Box>
    <Heading level={2} size="md" className={styles.title}>
      Validando pagamento
    </Heading>
    <Text className={styles.body}>
      Estamos confirmando com o banco. Não feche esta tela.
    </Text>
    <Box className={styles.track} aria-hidden>
      <Box className={styles.trackBar} />
    </Box>
  </Box>
)
