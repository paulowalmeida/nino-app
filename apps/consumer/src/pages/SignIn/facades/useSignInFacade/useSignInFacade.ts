import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'
import { useSignInDrawerRoute } from '@pages/sign-in/hooks/useSignInDrawerRoute/useSignInDrawerRoute'
import { useSignInBrand } from '@pages/sign-in/hooks/useSignInBrand/useSignInBrand'
import { useSignInMutations } from '@pages/sign-in/hooks/useSignInMutations/useSignInMutations'
import { useSignInStore } from '@pages/sign-in/states/sign-in/sign-in.store'

export const useSignInFacade = () => {
  const { store } = useSignInBrand()
  const route = useSignInDrawerRoute()
  const { consumer } = useConsumerSession()
  const clientState = useSignInStore()
  const mutations = useSignInMutations(
    { isOpen: route.isRequested, finish: route.finish },
    {
      onCodeRequested: clientState.goToCode,
      goToCompleteProfile: clientState.goToCompleteProfile,
      onPhoneCodeRequested: clientState.goToCompletePhoneCode,
      onSignedIn: clientState.goToDone,
    },
    consumer
  )

  return {
    isOpen: route.isRequested,
    close: route.close,
    store,
    consumer,
    step: clientState.step,
    channel: clientState.channel,
    setChannel: clientState.setChannel,
    phone: clientState.phone,
    setPhone: clientState.setPhone,
    email: clientState.email,
    setEmail: clientState.setEmail,
    code: clientState.code,
    setCode: clientState.setCode,
    name: clientState.name,
    setName: clientState.setName,
    goToIdentify: clientState.goToIdentify,
    goToMethods: clientState.goToMethods,
    reset: clientState.reset,
    requestCode: mutations.requestCode,
    isRequesting: mutations.isRequesting,
    requestFailed: mutations.requestFailed,
    verifyCode: mutations.verifyCode,
    isVerifying: mutations.isVerifying,
    verifyFailed: mutations.verifyFailed,
    googleFailed: route.googleFailed,
    requestPhoneCode: mutations.requestPhoneCode,
    isRequestingPhoneCode: mutations.isRequestingPhoneCode,
    requestPhoneCodeFailed: mutations.requestPhoneCodeFailed,
    verifyPhoneCode: mutations.verifyPhoneCode,
    isVerifyingPhoneCode: mutations.isVerifyingPhoneCode,
    verifyPhoneCodeFailed: mutations.verifyPhoneCodeFailed,
    finishProfile: mutations.finishProfile,
    isFinishingProfile: mutations.isFinishingProfile,
    finishProfileFailed: mutations.finishProfileFailed,
    goHomeSkippingPhone: mutations.skipPhone,
  }
}
