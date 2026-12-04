import { act, renderHook } from '@testing-library/react'
import { createElement, type ReactNode } from 'react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useStore } from '@hooks/useStore/useStore'
import { useStoreHome } from '@hooks/useStoreHome/useStoreHome'
import { usePromotionOffers } from '@hooks/usePromotionOffers/usePromotionOffers'
import { useCartSummary } from '@shared/hooks/useCartSummary/useCartSummary'

import { useAccountShortcuts } from './useAccountShortcuts'

vi.mock('@hooks/useStore/useStore')
vi.mock('@hooks/useStoreHome/useStoreHome')
vi.mock('@hooks/usePromotionOffers/usePromotionOffers')
vi.mock('@shared/hooks/useCartSummary/useCartSummary')

const noOffers = {
  couponSuggestions: [],
  freeDeliveryOffers: [],
  giftOffers: [],
}

const arrange = ({
  cartUnitId = 'unit-1',
  showSearch = true,
  offers = noOffers,
}: {
  cartUnitId?: string | null
  showSearch?: boolean
  offers?: typeof noOffers | Record<string, unknown[]>
} = {}) => {
  vi.mocked(useStore).mockReturnValue({
    store: { id: 'unit-1' },
  } as unknown as ReturnType<typeof useStore>)
  vi.mocked(useStoreHome).mockReturnValue({
    showSearch,
  } as ReturnType<typeof useStoreHome>)
  vi.mocked(usePromotionOffers).mockReturnValue(
    offers as unknown as ReturnType<typeof usePromotionOffers>
  )
  vi.mocked(useCartSummary).mockReturnValue({
    unitId: cartUnitId,
    count: 3,
  } as unknown as ReturnType<typeof useCartSummary>)
}

const renderShortcuts = () =>
  renderHook(
    () => ({ shortcuts: useAccountShortcuts(), location: useLocation() }),
    {
      wrapper: ({ children }: { children: ReactNode }) =>
        createElement(
          MemoryRouter,
          { initialEntries: ['/loja/conta/pedidos'] },
          createElement(
            Routes,
            null,
            createElement(Route, { path: '/:slug/*', element: children })
          )
        ),
    }
  )

describe('useAccountShortcuts', () => {
  beforeEach(() => vi.clearAllMocks())

  it('counts the cart of this store', () => {
    // Arrange
    arrange()

    // Act
    const { result } = renderShortcuts()

    // Assert
    expect(result.current.shortcuts.cartCount).toBe(3)
  })

  it('hides the count of a cart from another store', () => {
    // Arrange
    arrange({ cartUnitId: 'unit-2' })

    // Act
    const { result } = renderShortcuts()

    // Assert
    expect(result.current.shortcuts.cartCount).toBe(0)
  })

  it('sends the cart shortcut back to the store with the cart open', () => {
    // Arrange
    arrange()
    const { result } = renderShortcuts()

    // Act
    act(() => result.current.shortcuts.onOpenCart())

    // Assert
    expect(result.current.location.pathname).toBe('/loja')
    expect(result.current.location.search).toBe('?abrir=sacola')
  })

  it('drops search and coupons when the store does not offer them', () => {
    // Arrange
    arrange({ showSearch: false })

    // Act
    const { result } = renderShortcuts()

    // Assert
    expect(result.current.shortcuts.onOpenSearch).toBeUndefined()
    expect(result.current.shortcuts.onOpenCoupons).toBeUndefined()
  })

  it('keeps coupons when the store has an offer', () => {
    // Arrange
    arrange({ offers: { ...noOffers, couponSuggestions: [{}] } })

    // Act
    const { result } = renderShortcuts()

    // Assert
    expect(result.current.shortcuts.onOpenCoupons).toBeTypeOf('function')
  })
})
