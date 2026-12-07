import type { SetSetupChecklistState } from '@pages/Overview/types/SetSetupChecklistState.type'

export const dismissSetup = (set: SetSetupChecklistState, unitId: string) =>
  set(({ dismissedUnitIds }) => ({
    dismissedUnitIds: dismissedUnitIds.includes(unitId)
      ? dismissedUnitIds
      : [...dismissedUnitIds, unitId],
  }))
