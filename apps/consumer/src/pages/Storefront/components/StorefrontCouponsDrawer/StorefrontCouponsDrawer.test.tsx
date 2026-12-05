import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useStorefrontFacade } from '@pages/Storefront/facades/useStorefrontFacade/useStorefrontFacade'

import { StorefrontCouponsDrawer } from './StorefrontCouponsDrawer'
import {
  storefrontAvailableMock,
  storefrontBlockedMock,
} from './StorefrontCouponsDrawer.mock'

vi.mock('@shared/hooks/useStoreTint/useStoreTint', () => ({
  useStoreTint: () => undefined,
}))

vi.mock(
  '@pages/Storefront/facades/useStorefrontFacade/useStorefrontFacade',
  () => ({ useStorefrontFacade: vi.fn() })
)

const setFocusedPromotionId = vi.fn()
const setCouponsOpen = vi.fn()

const withFacade = (focusedPromotionId: string | null) =>
  vi.mocked(useStorefrontFacade).mockReturnValue({
    promotionPanelOffers: [storefrontAvailableMock, storefrontBlockedMock],
    couponBlockerOf: ({ id }: { id: string }) =>
      id === storefrontBlockedMock.id
        ? { kind: 'minimum', missing: 20, progress: 60 }
        : null,
    focusedPromotionId,
    setFocusedPromotionId,
    isCouponsOpen: false,
    setCouponsOpen,
  } as never)

describe('StorefrontCouponsDrawer', () => {
  beforeEach(() => vi.clearAllMocks())

  it('stays closed until a card is tapped', () => {
    withFacade(null)

    render(<StorefrontCouponsDrawer />)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('opens on the tapped offer, showing it without applying anything', async () => {
    withFacade(storefrontAvailableMock.id)

    render(<StorefrontCouponsDrawer />)

    expect(
      await screen.findByRole('dialog', { name: 'Cupons' })
    ).toBeInTheDocument()
    expect(screen.queryByText('Aplicar')).not.toBeInTheDocument()
  })

  it('clears the focused offer when the panel closes', async () => {
    withFacade(storefrontAvailableMock.id)

    render(<StorefrontCouponsDrawer />)
    await userEvent.click(await screen.findByLabelText('Fechar'))

    expect(setFocusedPromotionId).toHaveBeenCalledWith(null)
  })
})
