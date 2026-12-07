export type SetupChecklistState = {
  dismissedUnitIds: string[]
  dismiss: (unitId: string) => void
}
