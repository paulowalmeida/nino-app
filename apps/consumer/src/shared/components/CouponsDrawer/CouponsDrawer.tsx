import { Box } from '@nino/ds/components/Box'
import { Drawer } from '@nino/ds/components/Drawer'
import type { CouponCodeForm } from '@custom_types/promotion/coupon-code-form.type'
import type { PublicPromotion } from '@custom_types/promotion/public-promotion.type'
import type { CouponBlocker } from '@utils/coupon-blocker/coupon-blocker'

import { CouponsList } from './CouponsList/CouponsList'

import { StoreTintScope } from '@shared/components/StoreTintScope/StoreTintScope'
import styles from './CouponsDrawer.module.css'

type CouponsDrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  coupons: PublicPromotion[]
  blockerOf: (promotion: PublicPromotion) => CouponBlocker | null
  /** Cupom tocado fora do painel: abre na aba onde ele está. */
  focusedId?: string | null
  appliedId?: string
  codeForm?: CouponCodeForm
  onSelect?: (promotion: PublicPromotion) => void
  emptyAvailable: string
  emptyUnavailable: string
}

export const CouponsDrawer = ({
  open,
  onOpenChange,
  coupons,
  blockerOf,
  focusedId,
  appliedId,
  codeForm,
  onSelect,
  emptyAvailable,
  emptyUnavailable,
}: CouponsDrawerProps) => {
  const focused = coupons.find(({ id }) => id === focusedId)
  const defaultTab =
    focused && blockerOf(focused)
      ? ('unavailable' as const)
      : ('available' as const)

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      placement="right"
      size="26rem"
      fullOnMobile
      title="Cupons"
      bodyClassName={styles.body}
    >
      <StoreTintScope>
        <Box className={styles.page}>
          <CouponsList
            coupons={coupons}
            blockerOf={blockerOf}
            appliedId={appliedId}
            codeForm={codeForm}
            defaultTab={defaultTab}
            emptyAvailable={emptyAvailable}
            emptyUnavailable={emptyUnavailable}
            onSelect={onSelect}
          />
        </Box>
      </StoreTintScope>
    </Drawer>
  )
}
