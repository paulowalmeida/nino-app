import { describe, expect, it, vi } from 'vitest'

import { dismissSetup } from './dismiss-setup'
import { dismissSetupMock } from './dismiss-setup.mock'

const { unitId, otherUnitId } = dismissSetupMock

const applyTo = (dismissedUnitIds: string[]) => {
  const set = vi.fn()
  dismissSetup(set, unitId)
  const updater = set.mock.calls[0][0]
  return updater({ dismissedUnitIds })
}

describe(dismissSetup.name, () => {
  it('hides the checklist for the given unit only', () => {
    expect(applyTo([otherUnitId])).toEqual({
      dismissedUnitIds: [otherUnitId, unitId],
    })
  })

  it('does not repeat a unit that was already hidden', () => {
    expect(applyTo([unitId])).toEqual({ dismissedUnitIds: [unitId] })
  })
})
