import { useNavigate, useParams } from 'react-router'

import { useStore } from '@hooks/useStore/useStore'
import { useStoreHome } from '@hooks/useStoreHome/useStoreHome'
import { usePromotionOffers } from '@hooks/usePromotionOffers/usePromotionOffers'
import { useCartSummary } from '@shared/hooks/useCartSummary/useCartSummary'
import {
  STOREFRONT_PANEL_PARAM,
  STOREFRONT_PANELS,
} from '@shared/constants/storefront-panel.constants'
import { resolveSlug } from '@utils/resolve-slug'

/**
 * Os atalhos da barra que só a vitrine atende. Da conta, cada um leva de volta
 * à loja com o painel já aberto, e aparece nas mesmas condições da vitrine.
 */
export const useAccountShortcuts = () => {
  const navigate = useNavigate()
  const { slug } = useParams()
  const { store } = useStore(resolveSlug(slug) ?? undefined)
  const { showSearch } = useStoreHome()
  const cart = useCartSummary()
  const offers = usePromotionOffers(store?.id)

  const home = slug ? `/${slug}` : '/'
  const openPanel = (panel: string) =>
    navigate(`${home}?${STOREFRONT_PANEL_PARAM}=${panel}`)

  const ownsCart = !cart.unitId || cart.unitId === store?.id
  const hasOffers =
    offers.couponSuggestions.length +
      offers.freeDeliveryOffers.length +
      offers.giftOffers.length >
    0

  return {
    cartCount: ownsCart ? cart.count : 0,
    onOpenCart: () => openPanel(STOREFRONT_PANELS.cart),
    onOpenSearch: showSearch
      ? () => openPanel(STOREFRONT_PANELS.search)
      : undefined,
    onOpenCoupons: hasOffers
      ? () => openPanel(STOREFRONT_PANELS.coupons)
      : undefined,
  }
}
