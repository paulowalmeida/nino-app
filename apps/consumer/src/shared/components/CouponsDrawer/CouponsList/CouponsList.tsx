import { useState } from 'react'
import type { KeyboardEvent } from 'react'

import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { EmptyState } from '@nino/ds/components/EmptyState'
import { Input } from '@nino/ds/components/Input'
import { Tabs } from '@nino/ds/components/Tabs'
import { Text } from '@nino/ds/components/Text'
import type { CouponCodeForm } from '@custom_types/promotion/coupon-code-form.type'
import type { PublicPromotion } from '@custom_types/promotion/public-promotion.type'
import type { CouponBlocker } from '@utils/coupon-blocker/coupon-blocker'

import motion from '@styles/motion.module.css'
import { CouponsEmptyIllustration } from '@shared/components/Illustrations/CouponsEmptyIllustration/CouponsEmptyIllustration'
import { CouponCard } from '@shared/components/CouponCard/CouponCard'

import styles from './CouponsList.module.css'

type CouponsListProps = {
  coupons: PublicPromotion[]
  blockerOf: (promotion: PublicPromotion) => CouponBlocker | null
  appliedId?: string
  codeForm?: CouponCodeForm
  /** Aba que abre primeiro; a vitrine abre a de quem não vale ainda. */
  defaultTab: 'available' | 'unavailable'
  emptyAvailable: string
  emptyUnavailable: string
  /** Sem ele a lista só mostra as ofertas (vitrine); com ele, tocar aplica. */
  onSelect?: (promotion: PublicPromotion) => void
}

export const CouponsList = ({
  coupons,
  blockerOf,
  appliedId,
  codeForm,
  defaultTab,
  emptyAvailable,
  emptyUnavailable,
  onSelect,
}: CouponsListProps) => {
  const [code, setCode] = useState('')
  const available = coupons.filter((item) => !blockerOf(item))
  const unavailable = coupons.filter((item) => blockerOf(item))

  const submitCode = () => {
    if (code.trim()) codeForm?.onSubmit(code)
  }

  /* WHY: o painel pode viver dentro do formulário do pedido; Enter aqui
   * aplica o cupom em vez de confirmar o pedido. */
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    submitCode()
  }

  const list = (items: PublicPromotion[], emptyText: string) => (
    <Box as="ul" className={styles.couponList}>
      {items.length === 0 && (
        <EmptyState
          size="md"
          className={styles.emptyState}
          illustration={
            <Box className={motion.land}>
              <CouponsEmptyIllustration />
            </Box>
          }
        >
          {emptyText}
        </EmptyState>
      )}
      {items.map((promotion) => {
        const blocker = blockerOf(promotion)
        const isApplied = appliedId === promotion.id
        const card = (
          <CouponCard promotion={promotion} blocker={blocker}>
            {isApplied ? (
              <Text as="span" className={styles.appliedTag}>
                Aplicado
              </Text>
            ) : (
              onSelect &&
              !blocker && (
                <Text as="span" className={styles.applyTag}>
                  Aplicar
                </Text>
              )
            )}
          </CouponCard>
        )

        return (
          <li key={promotion.id}>
            {onSelect && !blocker && !isApplied ? (
              <button
                type="button"
                className={styles.couponButton}
                onClick={() => onSelect(promotion)}
              >
                {card}
              </button>
            ) : (
              card
            )}
          </li>
        )
      })}
    </Box>
  )

  return (
    <Box className={styles.couponsList}>
      {codeForm && (
        <>
          <Box direction="row" className={styles.codeForm}>
            <Input
              value={code}
              placeholder="Código do cupom"
              aria-label="Código do cupom"
              autoCapitalize="characters"
              error={!!codeForm.error}
              onKeyDown={handleKeyDown}
              onChange={(event) =>
                setCode(event.target.value.toUpperCase().replace(/\s/g, ''))
              }
            />
            <Button
              type="button"
              variant="secondary"
              loading={codeForm.isLoading}
              onClick={submitCode}
            >
              Aplicar
            </Button>
          </Box>
          {codeForm.error && (
            <Text role="alert" className={styles.codeError}>
              {codeForm.error}
            </Text>
          )}
        </>
      )}
      <Tabs
        className={styles.couponTabs}
        fullWidth
        label="Cupons da loja"
        defaultValue={defaultTab}
        tabs={[
          {
            value: 'available',
            label: `Disponíveis (${available.length})`,
            content: list(available, emptyAvailable),
          },
          {
            value: 'unavailable',
            label: `Indisponíveis (${unavailable.length})`,
            content: list(unavailable, emptyUnavailable),
          },
        ]}
      />
    </Box>
  )
}
