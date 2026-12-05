import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'

import { Drawer } from '@nino/ds/components/Drawer'
import { Box } from '@nino/ds/components/Box'
import { StoreTintScope } from '@shared/components/StoreTintScope/StoreTintScope'
import { SignInCodeForm } from '@pages/sign-in/components/SignInCodeForm/SignInCodeForm'
import { SignInCompletePhoneCode } from '@pages/sign-in/components/SignInCompletePhoneCode/SignInCompletePhoneCode'
import { SignInCompleteProfile } from '@pages/sign-in/components/SignInCompleteProfile/SignInCompleteProfile'
import { SignInIdentifyForm } from '@pages/sign-in/components/SignInIdentifyForm/SignInIdentifyForm'
import { SignInMethods } from '@pages/sign-in/components/SignInMethods/SignInMethods'
import { SignInSuccess } from '@pages/sign-in/components/SignInSuccess/SignInSuccess'
import { useSignInFacade } from '@pages/sign-in/facades/useSignInFacade/useSignInFacade'

import styles from './SignInDrawer.module.css'

/* WHY: login abre por cima da tela em que a pessoa está (`?entrar=1`), como
 * as outras gavetas do header — sair da loja para entrar quebrava o pedido. */
export const SignInDrawer = () => {
  const { state } = useLocation()
  const { isOpen, close, step, reset } = useSignInFacade()
  /* WHY: vindo do checkout, o nome digitado lá vira sugestão no cadastro e o
     telefone fica no pedido — vincular telefone pede código por WhatsApp,
     que ainda não está disponível em produção. */
  const checkoutName = (state as { checkoutName?: unknown } | null)
    ?.checkoutName
  const fromCheckout = typeof checkoutName === 'string'

  /* WHY: regra "Modal, Drawer e Dialog nascem fechados" — o retorno do
     Google chega com `?entrar=1` já na primeira renderização, e montar a
     gaveta aberta deixa a trava de ponteiro da Ark presa no <body>. */
  const [isMounted, setIsMounted] = useState(false)
  useEffect(() => setIsMounted(true), [])

  useEffect(() => {
    if (isOpen) reset()
  }, [isOpen, reset])

  return (
    <Drawer
      open={isMounted && isOpen}
      onOpenChange={(next) => {
        if (!next) close()
      }}
      placement="right"
      size="26rem"
      fullOnMobile
      title="Entrar"
    >
      <StoreTintScope>
        <Box className={styles.signInDrawerShell}>
          {step === 'method' && <SignInMethods />}
          {step === 'identify' && <SignInIdentifyForm />}
          {step === 'code' && <SignInCodeForm />}
          {step === 'complete-profile' && (
            <SignInCompleteProfile
              suggestedName={fromCheckout ? checkoutName : ''}
              askPhone={!fromCheckout}
            />
          )}
          {step === 'complete-phone-code' && <SignInCompletePhoneCode />}
          {step === 'done' && <SignInSuccess />}
        </Box>
      </StoreTintScope>
    </Drawer>
  )
}
