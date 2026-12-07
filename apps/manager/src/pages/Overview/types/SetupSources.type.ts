import type { UnitSettings } from '@shared/types/settings/unit-settings.type'

export type SetupSources = {
  productCount: number
  hoursCount: number
  zonesCount: number
  settings: UnitSettings | undefined
  hasLogo: boolean
  staffCount: number
}
