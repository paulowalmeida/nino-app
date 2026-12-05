import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { PublicPromotion } from '@custom_types/promotion/public-promotion.type'

import { CouponsDrawer } from './CouponsDrawer'
import { drawerAvailableMock, drawerBlockedMock } from './CouponsDrawer.mock'

vi.mock('@shared/hooks/useStoreTint/useStoreTint', () => ({
  useStoreTint: () => undefined,
}))

const onOpenChange = vi.fn()
const onSelect = vi.fn()

const renderDrawer = (focusedId?: string | null) =>
  render(
    <CouponsDrawer
      open
      onOpenChange={onOpenChange}
      coupons={[drawerAvailableMock, drawerBlockedMock]}
      blockerOf={({ id }: PublicPromotion) =>
        id === drawerBlockedMock.id
          ? { kind: 'minimum', missing: 10, progress: 67 }
          : null
      }
      focusedId={focusedId}
      onSelect={onSelect}
      emptyAvailable="Nada disponível"
      emptyUnavailable="Nada indisponível"
    />
  )

describe('CouponsDrawer', () => {
  beforeEach(() => vi.clearAllMocks())

  it('lists the coupons in tabs', () => {
    renderDrawer()

    expect(screen.getByRole('dialog', { name: 'Cupons' })).toBeInTheDocument()
    expect(
      screen.getByRole('tab', { name: 'Disponíveis (1)' })
    ).toBeInTheDocument()
    expect(screen.getByText('Cupom VOLTA10')).toBeInTheDocument()
  })

  it('applies a coupon with one tap, with no detail page', async () => {
    renderDrawer()

    await userEvent.click(screen.getByRole('button', { name: /Cupom VOLTA10/ }))

    expect(onSelect).toHaveBeenCalledWith(drawerAvailableMock)
  })

  it('opens on the tab of a focused coupon that does not apply yet', () => {
    renderDrawer(drawerBlockedMock.id)

    expect(
      screen.getByRole('tab', { name: 'Indisponíveis (1)' })
    ).toHaveAttribute('aria-selected', 'true')
  })
})
