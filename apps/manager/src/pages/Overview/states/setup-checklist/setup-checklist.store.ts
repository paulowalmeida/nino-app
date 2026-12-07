import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { dismissSetup } from '@pages/Overview/states/setup-checklist/operations/dismiss-setup/dismiss-setup'
import type { SetupChecklistState } from '@pages/Overview/types/SetupChecklistState.type'

// WHY: ocultar é escolha do lojista neste aparelho, não dado da loja na API
export const useSetupChecklistStore = create<SetupChecklistState>()(
  persist(
    (set) => ({
      dismissedUnitIds: [],
      dismiss: (unitId) => dismissSetup(set, unitId),
    }),
    {
      name: 'nino-manager:setup-checklist',
      partialize: ({ dismissedUnitIds }) => ({ dismissedUnitIds }),
    }
  )
)
