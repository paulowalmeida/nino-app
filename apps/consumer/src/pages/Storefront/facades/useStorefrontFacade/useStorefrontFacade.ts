import { useMenu } from '@pages/Storefront/hooks/useMenu/useMenu'
import { useOpeningHours } from '@hooks/useOpeningHours/useOpeningHours'
import { usePublicSettings } from '@hooks/usePublicSettings/usePublicSettings'
import { useStore } from '@hooks/useStore/useStore'
import { useIsDesktop } from '@pages/Storefront/hooks/useIsDesktop/useIsDesktop'
import { useMenuSearch } from '@pages/Storefront/hooks/useMenuSearch/useMenuSearch'
import { useMenuSections } from '@pages/Storefront/hooks/useMenuSections/useMenuSections'
import { useMenuItemAction } from '@pages/Storefront/hooks/useMenuItemAction/useMenuItemAction'
import { useStorefrontCart } from '@pages/Storefront/hooks/useStorefrontCart/useStorefrontCart'
import { useStorefrontSlug } from '@pages/Storefront/hooks/useStorefrontSlug/useStorefrontSlug'
import { useHomeInteractionStore } from '@pages/Storefront/states/storefront/storefront.state'
import { useDeliveryZones } from '@shared/hooks/useDeliveryZones/useDeliveryZones'
import { couponBlocker } from '@utils/coupon-blocker/coupon-blocker'
import { eligibleSubtotal } from '@utils/eligible-subtotal/eligible-subtotal'
import type { PublicPromotion } from '@custom_types/promotion/public-promotion.type'
import { usePromotionOffers } from '@hooks/usePromotionOffers/usePromotionOffers'
import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'
import { useLogout } from '@shared/hooks/useLogout/useLogout'
import { useLocation } from 'react-router'

export const useStorefrontFacade = (requestedSlug?: string) => {
  const routeSlug = useStorefrontSlug()
  const slug = requestedSlug ?? routeSlug
  const { search: locationSearch } = useLocation()
  const requestedUnitSlug =
    new URLSearchParams(locationSearch).get('unidade') ?? undefined
  const storeQuery = useStore(slug, requestedUnitSlug)
  const unitId = storeQuery.store?.id
  const menuQuery = useMenu(unitId)
  const hoursQuery = useOpeningHours(unitId)
  const settingsQuery = usePublicSettings(unitId)
  const cart = useStorefrontCart(unitId)
  const offers = usePromotionOffers(unitId)
  const zonesQuery = useDeliveryZones(unitId)
  const menuItemAction = useMenuItemAction(unitId)
  const search = useHomeInteractionStore((state) => state.search)
  const setSearch = useHomeInteractionStore((state) => state.setSearch)
  const isSearchOpen = useHomeInteractionStore((state) => state.isSearchOpen)
  const setSearchOpen = useHomeInteractionStore((state) => state.setSearchOpen)
  const isCartOpen = useHomeInteractionStore((state) => state.isCartOpen)
  const setCartOpen = useHomeInteractionStore((state) => state.setCartOpen)
  const isInfoOpen = useHomeInteractionStore((state) => state.isInfoOpen)
  const setInfoOpen = useHomeInteractionStore((state) => state.setInfoOpen)
  const selectedItem = useHomeInteractionStore((state) => state.selectedItem)
  const setSelectedItem = useHomeInteractionStore(
    (state) => state.setSelectedItem
  )
  const menuSections = useMenuSections(menuQuery.sections)
  const menuSearch = useMenuSearch(menuQuery.sections, search)
  const focusedPromotionId = useHomeInteractionStore(
    (state) => state.focusedPromotionId
  )
  const setFocusedPromotionId = useHomeInteractionStore(
    (state) => state.setFocusedPromotionId
  )
  const isCouponsOpen = useHomeInteractionStore((state) => state.isCouponsOpen)
  const setCouponsOpen = useHomeInteractionStore(
    (state) => state.setCouponsOpen
  )
  const togglePanel = useHomeInteractionStore((state) => state.togglePanel)
  const closePanels = useHomeInteractionStore((state) => state.closePanels)
  const isDesktop = useIsDesktop()
  // WHY: o painel lista tudo que a loja divulga, sem repetir a oferta que
  // entra por mais de um caminho (cupom com código e desconto automático).
  const promotionPanelOffers = [
    ...offers.couponSuggestions,
    ...offers.freeDeliveryOffers,
    ...offers.giftOffers,
  ].filter(
    (promotion, index, all) =>
      all.findIndex(({ id }) => id === promotion.id) === index
  )
  const couponBlockerOf = (promotion: PublicPromotion) =>
    couponBlocker(promotion, {
      subtotal: cart.cartTotal,
      eligibleSubtotal: eligibleSubtotal(
        cart.cartLines,
        promotion.eligibleProductIds
      ),
    })
  const { consumer, isPending: isConsumerPending } = useConsumerSession()
  const logout = useLogout()

  return {
    store: storeQuery.store,
    isStorePending: storeQuery.isPending,
    isStoreError: storeQuery.isError,
    isHeaderPending:
      storeQuery.isPending ||
      menuQuery.isPending ||
      hoursQuery.isPending ||
      settingsQuery.isPending ||
      isConsumerPending,
    sections: menuQuery.sections,
    isMenuPending: menuQuery.isPending,
    isMenuError: menuQuery.isError,
    retryMenu: menuQuery.refetch,
    hours: hoursQuery.hours,
    isHoursPending: hoursQuery.isPending,
    estimatedMinutes: settingsQuery.estimatedMinutes,
    showAddressOnStoreInfo:
      settingsQuery.settings?.showAddressOnStoreInfo ?? true,
    ...cart,
    freeDelivery: offers.freeDelivery,
    discountOffer: offers.discountOffers[0],
    giftOffer: offers.giftOffer,
    packageOffers: offers.packageOffers,
    promotionPanelOffers,
    couponBlockerOf,
    deliveryZones: zonesQuery.zones,
    focusedPromotionId,
    setFocusedPromotionId,
    isCouponsOpen,
    setCouponsOpen,
    bannerOffers: offers.bannerOffers,
    ...menuItemAction,
    ...menuSections,
    ...menuSearch,
    isDesktop,
    consumer,
    logout: logout.mutate,
    isLoggingOut: logout.isPending,
    search,
    setSearch,
    isSearchOpen,
    setSearchOpen,
    isCartOpen,
    setCartOpen,
    togglePanel,
    closePanels,
    isInfoOpen,
    setInfoOpen,
    selectedItem,
    setSelectedItem,
    reset: useHomeInteractionStore((state) => state.reset),
  }
}

export type StorefrontFacade = ReturnType<typeof useStorefrontFacade>
