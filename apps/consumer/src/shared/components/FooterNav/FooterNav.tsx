import { PoweredBy } from '@shared/components/PoweredBy/PoweredBy'
import { TabBar } from '@shared/components/TabBar/TabBar/TabBar'

type FooterNavProps = {
  base: string
  cartCount?: number
  onOpenCart?: () => void
  onOpenSearch?: () => void
  onOpenCoupons?: () => void
  onOpenStoreInfo?: () => void
  isCartOpen?: boolean
  isSearchOpen?: boolean
  isCouponsOpen?: boolean
  onClosePanels?: () => void
}

export const FooterNav = ({
  base,
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenCoupons,
  onOpenStoreInfo,
  isCartOpen,
  isSearchOpen,
  isCouponsOpen,
  onClosePanels,
}: FooterNavProps) => (
  <>
    <PoweredBy />
    <TabBar
      base={base}
      cartCount={cartCount}
      onOpenCart={onOpenCart}
      onOpenSearch={onOpenSearch}
      onOpenCoupons={onOpenCoupons}
      onOpenStoreInfo={onOpenStoreInfo}
      isCartOpen={isCartOpen}
      isSearchOpen={isSearchOpen}
      isCouponsOpen={isCouponsOpen}
      onClosePanels={onClosePanels}
    />
  </>
)
