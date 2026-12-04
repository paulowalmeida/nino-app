import { useCallback } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router'

import {
  GOOGLE_ERROR_PARAM,
  RETURN_TO_PARAM,
  SIGN_IN_PARAM,
  removeSignInParams,
  safeReturnTo,
} from '@shared/utils/sign-in-href/sign-in-href'

/**
 * A gaveta de login abre e fecha pela URL (`?entrar=1`). Fechar tira os
 * parâmetros do login e mantém a tela de baixo; terminar o login vai para o
 * `returnTo` quando o guard de rota protegida mandou um.
 */
export const useSignInDrawerRoute = () => {
  const navigate = useNavigate()
  const { pathname, search, hash } = useLocation()
  const [searchParams] = useSearchParams()
  const returnTo = safeReturnTo(searchParams.get(RETURN_TO_PARAM))

  const close = useCallback(
    () =>
      void navigate(
        { pathname, search: removeSignInParams(search), hash },
        { replace: true }
      ),
    [hash, navigate, pathname, search]
  )

  const finish = useCallback(() => {
    if (!returnTo) {
      close()
      return
    }
    void navigate(returnTo, { replace: true })
  }, [close, navigate, returnTo])

  return {
    isRequested: searchParams.has(SIGN_IN_PARAM),
    googleFailed: searchParams.get(GOOGLE_ERROR_PARAM) === '1',
    close,
    finish,
  }
}
