import { useEffect, useState } from 'react'

/* WHY: regra "Modal, Drawer e Dialog nascem fechados" — o Dialog da Ark
 * montado já aberto prende a trava de ponteiro no <body> e a página para de
 * aceitar cliques. Gaveta cujo "aberto" vem da URL ou de estado global pode
 * montar aberta (link direto, voltar do navegador); aqui ela abre só no
 * render seguinte, como uma abertura normal. */
export const useBornClosed = (open: boolean): boolean => {
  const [isMounted, setIsMounted] = useState(false)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])
  return isMounted && open
}
