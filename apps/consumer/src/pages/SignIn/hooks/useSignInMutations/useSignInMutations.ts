import { useCallback, useEffect, useRef } from 'react'

import type { Consumer } from '@custom_types/consumer/consumer'
import type { OtpCredentials } from '@shared/types/consumer/otp-credentials'
import { useCompleteProfile } from '@shared/hooks/useCompleteProfile/useCompleteProfile'
import { useRequestPhoneLink } from '@shared/hooks/useRequestPhoneLink/useRequestPhoneLink'
import { useVerifyPhoneLink } from '@shared/hooks/useVerifyPhoneLink/useVerifyPhoneLink'
import { useRequestOtp } from '@pages/sign-in/hooks/useRequestOtp/useRequestOtp'
import { useVerifyOtp } from '@pages/sign-in/hooks/useVerifyOtp/useVerifyOtp'
import { resolveProfileName } from '@pages/sign-in/utils/resolveProfileName/resolveProfileName'

type SignInDrawerRoute = {
  isOpen: boolean
  finish: () => void
}

type SignInMutationsHandlers = {
  onCodeRequested: () => void
  goToCompleteProfile: (name: string) => void
  onPhoneCodeRequested: () => void
  onSignedIn: () => void
}

/* tempo para o check de sucesso ser visto antes da gaveta fechar */
export const SIGNED_IN_HOLD_MS = 900

/**
 * Onde os jeitos de entrar terminam no mesmo lugar: uma conta com cadastro
 * completo fecha a gaveta (ou segue para o `returnTo`); uma conta nova ou
 * incompleta cai no passo de completar cadastro. A decisão mora aqui porque
 * as duas coisas que ela precisa — o resultado da mutação e a navegação — são
 * coisas que um Hook coordena, nunca um facade.
 *
 * O Google não passa por aqui como mutação: é redirect (ver
 * `SignInGoogleButton`/`buildGoogleAuthUrl`), então quando ele termina a
 * sessão já chega pronta em `consumer`, sem nenhum clique interno.
 */
export const useSignInMutations = (
  { isOpen, finish }: SignInDrawerRoute,
  {
    onCodeRequested,
    goToCompleteProfile,
    onPhoneCodeRequested,
    onSignedIn,
  }: SignInMutationsHandlers,
  consumer: Consumer | null
) => {
  const request = useRequestOtp()
  const verify = useVerifyOtp()
  const requestLink = useRequestPhoneLink()
  const verifyLink = useVerifyPhoneLink()
  const completeProfile = useCompleteProfile()

  const handleLoggedIn = useCallback(
    (consumer: Consumer) => {
      if (consumer.profileCompletedAt) {
        onSignedIn()
        window.setTimeout(finish, SIGNED_IN_HOLD_MS)
        return
      }
      goToCompleteProfile(resolveProfileName(consumer.name))
    },
    [finish, goToCompleteProfile, onSignedIn]
  )

  /* WHY: a gaveta vive montada no layout da loja; a sessão que já existe só
     conta quando ela abre (retorno do Google, link antigo com conta ativa). */
  const handledInitialSession = useRef(false)
  useEffect(() => {
    if (!isOpen) {
      handledInitialSession.current = false
      return
    }
    if (handledInitialSession.current || !consumer) return
    handledInitialSession.current = true
    handleLoggedIn(consumer)
  }, [consumer, handleLoggedIn, isOpen])

  const requestCode = (credentials: OtpCredentials) =>
    request.mutate(credentials, { onSuccess: onCodeRequested })

  const verifyCode = (credentials: OtpCredentials, code: string) =>
    verify.mutate({ credentials, code }, { onSuccess: handleLoggedIn })

  const requestPhoneCode = (phone: string) =>
    requestLink.mutate({ phone }, { onSuccess: onPhoneCodeRequested })

  const verifyPhoneCode = (phone: string, code: string) =>
    verifyLink.mutate({ phone, code }, { onSuccess: finish })

  /**
   * Fecha o cadastro. O nome sempre é salvo; o telefone é o que decide o
   * próximo passo — sem ele a pessoa já está pronta para a loja, com ele
   * falta confirmar o número antes de ir embora.
   */
  const finishProfile = (name: string, phone: string) =>
    completeProfile.mutate(
      { name },
      {
        onSuccess: () => (phone ? requestPhoneCode(phone) : finish()),
      }
    )

  return {
    requestCode,
    isRequesting: request.isPending,
    requestFailed: request.isError,
    verifyCode,
    isVerifying: verify.isPending,
    verifyFailed: verify.isError,
    requestPhoneCode,
    isRequestingPhoneCode: requestLink.isPending,
    requestPhoneCodeFailed: requestLink.isError,
    verifyPhoneCode,
    isVerifyingPhoneCode: verifyLink.isPending,
    verifyPhoneCodeFailed: verifyLink.isError,
    finishProfile,
    isFinishingProfile: completeProfile.isPending || requestLink.isPending,
    finishProfileFailed: completeProfile.isError,
    skipPhone: finish,
  }
}
