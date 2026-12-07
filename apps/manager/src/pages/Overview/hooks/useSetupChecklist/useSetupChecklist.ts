import { useSetupChecklistStore } from '@pages/Overview/states/setup-checklist/setup-checklist.store'
import { buildSetupSteps } from '@pages/Overview/utils/setup-steps/setup-steps'
import { useDeliveryZones } from '@shared/hooks/delivery-zone/useDeliveryZones/useDeliveryZones'
import { useMenu } from '@shared/hooks/product/useMenu/useMenu'
import { useOpeningHours } from '@shared/hooks/settings/useOpeningHours/useOpeningHours'
import { useSettings } from '@shared/hooks/settings/useSettings/useSettings'
import { useStaff } from '@shared/hooks/team/useStaff/useStaff'
import { useUnitDetail } from '@shared/hooks/unit/useUnitDetail/useUnitDetail'
import { unitStoreUrlFor } from '@shared/utils/store-url/store-url'

export const useSetupChecklist = (unitId: string | null) => {
  const menu = useMenu(unitId)
  const openingHours = useOpeningHours(unitId)
  const settings = useSettings(unitId)
  const deliveryZones = useDeliveryZones(unitId)
  const unitDetail = useUnitDetail(unitId)
  const staff = useStaff(unitId)
  const isDismissed = useSetupChecklistStore(({ dismissedUnitIds }) =>
    dismissedUnitIds.includes(unitId ?? '')
  )
  const dismissUnit = useSetupChecklistStore(({ dismiss }) => dismiss)

  const allSteps = buildSetupSteps({
    productCount: menu.data?.data.length ?? 0,
    hoursCount: openingHours.hours.length,
    zonesCount: deliveryZones.zones.length,
    settings: settings.data,
    hasLogo: !!unitDetail.data?.logoUrl,
    staffCount: staff.data?.pagination.total ?? 0,
  })
  const steps = allSteps.filter(({ isOptional }) => !isOptional)
  const extras = allSteps.filter(({ isOptional }) => isOptional)
  const doneCount = steps.filter(({ isDone }) => isDone).length
  const isReady = doneCount === steps.length
  const hasPendingExtras = extras.some(({ isDone }) => !isDone)
  const isPublished = unitDetail.data?.status?.name === 'ACTIVE'

  return {
    steps,
    extras: extras.filter(({ isDone }) => !isDone),
    doneCount,
    isReady,
    isPublished,
    storeUrl: unitDetail.data
      ? unitStoreUrlFor(unitDetail.data, window.location.hostname)
      : undefined,
    isHidden: isPublished && (isDismissed || !hasPendingExtras),
    isPending:
      menu.isPending ||
      openingHours.isPending ||
      settings.isPending ||
      deliveryZones.isPending ||
      unitDetail.isPending,
    dismiss: () => unitId && dismissUnit(unitId),
  }
}
