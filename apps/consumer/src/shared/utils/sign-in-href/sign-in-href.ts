export const SIGN_IN_PARAM = 'entrar'
export const RETURN_TO_PARAM = 'returnTo'
export const GOOGLE_ERROR_PARAM = 'googleError'

const URL_BASE = 'http://nino.local'

/**
 * WHY: a gaveta de login mora na URL, por cima da tela atual — header, aba da
 * conta, checkout e o guard de rota protegida apontam para cá, e o retorno do
 * Google cai na mesma URL e reabre a gaveta sozinho.
 *
 * `returnTo` só entra quando quem chama precisa sair da tela atual depois do
 * login (o guard de `/conta`); sem ele, entrar só fecha a gaveta.
 */
export const buildSignInHref = (path: string, returnTo?: string) => {
  const url = new URL(path, URL_BASE)
  url.searchParams.set(SIGN_IN_PARAM, '1')
  if (returnTo) url.searchParams.set(RETURN_TO_PARAM, returnTo)

  return `${url.pathname}${url.search}${url.hash}`
}

export const removeSignInParams = (search: string) => {
  const params = new URLSearchParams(search)
  params.delete(SIGN_IN_PARAM)
  params.delete(RETURN_TO_PARAM)
  params.delete(GOOGLE_ERROR_PARAM)
  const rest = params.toString()

  return rest ? `?${rest}` : ''
}

/** Só caminho interno: `//host` e URL absoluta viram open redirect. */
export const safeReturnTo = (returnTo: string | null) =>
  returnTo?.startsWith('/') && !returnTo.startsWith('//') ? returnTo : null
