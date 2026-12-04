import { describe, expect, it, vi } from 'vitest'

import type { SetStorefrontInteractionState } from '@pages/Storefront/types/SetStorefrontInteractionState.type'
import type { StorefrontInteractionState } from '@pages/Storefront/types/StorefrontInteractionState.type'

import { closeHomePanels, toggleHomePanel } from './panels'
import { homePanelsStateMock } from './panels.mock'

const nextStateFrom = (set: ReturnType<typeof vi.fn>) => {
  const updater = set.mock.calls[0][0] as (
    state: StorefrontInteractionState
  ) => Partial<StorefrontInteractionState>
  return updater(homePanelsStateMock as StorefrontInteractionState)
}

describe('toggleHomePanel', () => {
  it('opens the asked panel and closes the open one', () => {
    // Arrange
    const set = vi.fn()

    // Act
    toggleHomePanel(set as unknown as SetStorefrontInteractionState, 'search')

    // Assert
    expect(nextStateFrom(set)).toMatchObject({
      isCartOpen: false,
      isSearchOpen: true,
      isCouponsOpen: false,
    })
  })

  it('closes the panel that is already open', () => {
    // Arrange
    const set = vi.fn()

    // Act
    toggleHomePanel(set as unknown as SetStorefrontInteractionState, 'cart')

    // Assert
    expect(nextStateFrom(set)).toMatchObject({
      isCartOpen: false,
      isSearchOpen: false,
      isCouponsOpen: false,
    })
  })
})

describe('closeHomePanels', () => {
  it('closes every panel and drops the search term', () => {
    // Arrange
    const set = vi.fn()

    // Act
    closeHomePanels(set as unknown as SetStorefrontInteractionState)

    // Assert
    expect(set).toHaveBeenCalledWith({
      isCartOpen: false,
      isSearchOpen: false,
      isCouponsOpen: false,
      search: '',
    })
  })
})
