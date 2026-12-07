import type { SetupChecklistState } from './SetupChecklistState.type'

export type SetSetupChecklistState = (
  updater:
    | Partial<SetupChecklistState>
    | ((state: SetupChecklistState) => Partial<SetupChecklistState>)
) => void
