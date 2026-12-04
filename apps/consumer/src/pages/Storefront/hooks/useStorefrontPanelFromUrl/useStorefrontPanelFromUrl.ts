import { useEffect } from 'react'
import { useSearchParams } from 'react-router'

import {
  STOREFRONT_PANEL_PARAM,
  STOREFRONT_PANELS,
} from '@shared/constants/storefront-panel.constants'
import { useHomeInteractionStore } from '@pages/Storefront/states/storefront/storefront.state'

/**
 * Abre o painel pedido em `?abrir=` e tira o pedido da URL, para que o voltar
 * do navegador não reabra o painel que a pessoa já fechou.
 */
export const useStorefrontPanelFromUrl = () => {
  const [params, setParams] = useSearchParams()
  const panel = params.get(STOREFRONT_PANEL_PARAM)
  const setCartOpen = useHomeInteractionStore((state) => state.setCartOpen)
  const setSearchOpen = useHomeInteractionStore((state) => state.setSearchOpen)
  const setCouponsOpen = useHomeInteractionStore(
    (state) => state.setCouponsOpen
  )

  useEffect(() => {
    if (!panel) return

    if (panel === STOREFRONT_PANELS.cart) setCartOpen(true)
    if (panel === STOREFRONT_PANELS.search) setSearchOpen(true)
    if (panel === STOREFRONT_PANELS.coupons) setCouponsOpen(true)

    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        next.delete(STOREFRONT_PANEL_PARAM)
        return next
      },
      { replace: true }
    )
  }, [panel, setParams, setCartOpen, setSearchOpen, setCouponsOpen])
}
