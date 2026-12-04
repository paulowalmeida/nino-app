import { describe, expect, it, vi } from 'vitest'

import { setAccountDrawerOpen } from './visibility'
import { accountDrawerVisibilityMock } from './visibility.mock'

describe('setAccountDrawerOpen', () => {
  it('stores the account drawer visibility', () => {
    // Arrange
    const set = vi.fn()

    // Act
    setAccountDrawerOpen(set, accountDrawerVisibilityMock.open)

    // Assert
    expect(set).toHaveBeenCalledWith({ isOpen: true })
  })
})
