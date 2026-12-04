import { renderHook } from '@testing-library/react'
import { createElement, type ReactNode } from 'react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'

import { useHomeInteractionStore } from '@pages/Storefront/states/storefront/storefront.state'

import { useStorefrontPanelFromUrl } from './useStorefrontPanelFromUrl'

const renderAt = (entry: string) =>
  renderHook(() => useStorefrontPanelFromUrl(), {
    wrapper: ({ children }: { children: ReactNode }) =>
      createElement(MemoryRouter, { initialEntries: [entry] }, children),
  })

describe('useStorefrontPanelFromUrl', () => {
  afterEach(() => useHomeInteractionStore.getState().reset())

  it('opens the cart when the URL asks for it', () => {
    // Arrange & Act
    renderAt('/loja?abrir=sacola')

    // Assert
    expect(useHomeInteractionStore.getState().isCartOpen).toBe(true)
  })

  it('opens the search when the URL asks for it', () => {
    // Arrange & Act
    renderAt('/loja?abrir=busca')

    // Assert
    expect(useHomeInteractionStore.getState().isSearchOpen).toBe(true)
  })

  it('opens the coupons when the URL asks for it', () => {
    // Arrange & Act
    renderAt('/loja?abrir=cupons')

    // Assert
    expect(useHomeInteractionStore.getState().isCouponsOpen).toBe(true)
  })

  it('leaves every panel closed without the parameter', () => {
    // Arrange & Act
    renderAt('/loja')

    // Assert
    const state = useHomeInteractionStore.getState()
    expect(state.isCartOpen || state.isSearchOpen || state.isCouponsOpen).toBe(
      false
    )
  })
})
