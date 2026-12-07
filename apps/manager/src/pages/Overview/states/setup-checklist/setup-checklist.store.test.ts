import { beforeEach, describe, expect, it } from 'vitest'

import { useSetupChecklistStore } from './setup-checklist.store'
import { setupChecklistStoreMock } from './setup-checklist.store.mock'

describe('useSetupChecklistStore', () => {
  beforeEach(() => {
    useSetupChecklistStore.setState({ dismissedUnitIds: [] })
  })

  it('remembers that the checklist was hidden for a unit', () => {
    useSetupChecklistStore.getState().dismiss(setupChecklistStoreMock.unitId)

    expect(useSetupChecklistStore.getState().dismissedUnitIds).toEqual([
      setupChecklistStoreMock.unitId,
    ])
  })
})
