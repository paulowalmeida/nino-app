import type { SetStorefrontInteractionState } from '@pages/Storefront/types/SetStorefrontInteractionState.type'
import type { StorefrontPanel } from '@pages/Storefront/types/StorefrontPanel.type'

const CLOSED = { isCartOpen: false, isSearchOpen: false, isCouponsOpen: false }

/**
 * Uma gaveta da barra por vez: abrir uma fecha as outras, e tocar na aba da
 * que já está aberta a fecha. Fechar a busca leva o termo junto.
 */
export const toggleHomePanel = (
  set: SetStorefrontInteractionState,
  panel: StorefrontPanel
) =>
  set((state) => {
    const isOpen = {
      cart: state.isCartOpen,
      search: state.isSearchOpen,
      coupons: state.isCouponsOpen,
    }[panel]

    return {
      ...CLOSED,
      search: '',
      isCartOpen: !isOpen && panel === 'cart',
      isSearchOpen: !isOpen && panel === 'search',
      isCouponsOpen: !isOpen && panel === 'coupons',
    }
  })

export const closeHomePanels = (set: SetStorefrontInteractionState) =>
  set({ ...CLOSED, search: '' })
