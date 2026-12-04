import { afterEach, describe, expect, it } from 'vitest'

import { useAccountDrawerStore } from './accountDrawer.state'
import { accountDrawerStateMock } from './accountDrawer.state.mock'

describe('useAccountDrawerStore', () => {
  afterEach(() => useAccountDrawerStore.setState({ isOpen: false }))

  it('starts closed', () => {
    // Assert
    expect(useAccountDrawerStore.getState().isOpen).toBe(false)
  })

  it('opens through its own action', () => {
    // Act
    useAccountDrawerStore.getState().setOpen(accountDrawerStateMock.open)

    // Assert
    expect(useAccountDrawerStore.getState().isOpen).toBe(true)
  })
})
