import { Box } from '@nino/ds/components/Box'
import { Heading } from '@nino/ds/components/Heading'
import { Icon } from '@nino/ds/components/Icon'

import styles from './SignInSuccess.module.css'
import motion from '@styles/motion.module.css'

/** O instante entre confirmar o código e a gaveta fechar: deu certo. */
export const SignInSuccess = () => (
  <Box role="status" className={styles.signInSuccess}>
    <Box className={`${motion.land} ${styles.mark}`} aria-hidden="true">
      <Icon name="check" />
    </Box>
    <Heading level={1} className={`${motion.deal} ${styles.title}`}>
      Número confirmado
    </Heading>
  </Box>
)
