import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Heading } from '@nino/ds/components/Heading'
import { Icon } from '@nino/ds/components/Icon'
import { Text } from '@nino/ds/components/Text'
import { displayName } from '@utils/store-info'
import { riseDelay } from '@utils/rise-delay'
import { SignInGoogleButton } from '@pages/sign-in/components/SignInGoogleButton/SignInGoogleButton'
import { PHONE_OTP_AVAILABLE } from '@constants/otp.constants'
import { useSignInFacade } from '@pages/sign-in/facades/useSignInFacade/useSignInFacade'

import styles from './SignInMethods.module.css'
import motion from '@styles/motion.module.css'

/**
 * Por onde entrar. Celular vai primeiro e no peso de CTA: é o único caminho
 * que já sai do login com o contato confirmado — o que a loja mais precisa
 * para entregar. Google e e-mail continuam abertos, um degrau abaixo.
 */
export const SignInMethods = () => {
  const { store, setChannel } = useSignInFacade()

  return (
    <Box>
      <Heading
        level={1}
        className={`${motion.land} ${styles.signInMethodsTitle}`}
      >
        Bora pedir?
      </Heading>
      <Text
        size="sm"
        className={`${motion.deal} ${styles.signInMethodsSubtitle}`}
        style={riseDelay(120)}
      >
        {store
          ? `Entre para fazer seu pedido no ${displayName(store)}.`
          : 'Entre para fazer seu pedido.'}
      </Text>

      <Box className={motion.deal} style={riseDelay(165)}>
        <Button
          type="button"
          className={`${motion.press} ${styles.signInMethodsPrimary}`}
          onClick={() => setChannel('phone')}
          disabled={!PHONE_OTP_AVAILABLE}
        >
          Entrar com celular
        </Button>
      </Box>

      <Box
        direction="row"
        className={`${motion.deal} ${styles.signInMethodsDivider}`}
        style={riseDelay(210)}
      >
        <Text size="xs" color="faintest" className={styles.dividerLabel}>
          ou
        </Text>
      </Box>

      <Box className={motion.deal} style={riseDelay(255)}>
        <SignInGoogleButton />
      </Box>

      <Box className={motion.deal} style={riseDelay(300)}>
        <Button
          type="button"
          variant="ghost"
          className={`${motion.press} ${styles.signInMethodsSecondary}`}
          onClick={() => setChannel('email')}
        >
          <Icon name="mail" className={styles.secondaryIcon} />
          Entrar com e-mail
        </Button>
      </Box>
    </Box>
  )
}
