import type { MenuItem } from '@custom_types/menu/menu-item'
import type { StorefrontPanel } from './StorefrontPanel.type'

export type StorefrontInteractionState = {
  search: string
  isSearchOpen: boolean
  isCartOpen: boolean
  isInfoOpen: boolean
  selectedItem: MenuItem | null
  focusedPromotionId: string | null
  isCouponsOpen: boolean
  setSearch: (search: string) => void
  setSearchOpen: (open: boolean) => void
  setCartOpen: (open: boolean) => void
  setInfoOpen: (open: boolean) => void
  setSelectedItem: (item: MenuItem | null) => void
  setFocusedPromotionId: (id: string | null) => void
  setCouponsOpen: (open: boolean) => void
  togglePanel: (panel: StorefrontPanel) => void
  closePanels: () => void
  reset: () => void
}
