import { useStorefrontFacade } from '@pages/Storefront/facades/useStorefrontFacade/useStorefrontFacade'

import { CouponsDrawer } from '@shared/components/CouponsDrawer/CouponsDrawer'
import { useBornClosed } from '@shared/hooks/useBornClosed/useBornClosed'

/* WHY: a vitrine só mostra a oferta; quem aplica o cupom é o checkout.
 * Tocar num cartão da faixa abre o painel na aba onde ele está. */
export const StorefrontCouponsDrawer = () => {
  const {
    promotionPanelOffers,
    couponBlockerOf,
    focusedPromotionId,
    setFocusedPromotionId,
    isCouponsOpen,
    setCouponsOpen,
  } = useStorefrontFacade()
  const isOpen = useBornClosed(isCouponsOpen || !!focusedPromotionId)

  const close = () => {
    setFocusedPromotionId(null)
    setCouponsOpen(false)
  }

  return (
    <CouponsDrawer
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) close()
      }}
      coupons={promotionPanelOffers}
      blockerOf={couponBlockerOf}
      focusedId={focusedPromotionId}
      emptyAvailable="Nenhuma oferta vale para a sacola ainda."
      emptyUnavailable="Todas as ofertas valem para a sacola."
    />
  )
}
