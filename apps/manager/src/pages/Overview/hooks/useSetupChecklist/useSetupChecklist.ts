import { buildSetupSteps } from '@pages/Overview/utils/setup-steps'
import { useDeliveryZones } from '@shared/hooks/delivery-zone/useDeliveryZones/useDeliveryZones'
import { useMenu } from '@shared/hooks/product/useMenu/useMenu'
import { useOpeningHours } from '@shared/hooks/settings/useOpeningHours/useOpeningHours'
import { useSettings } from '@shared/hooks/settings/useSettings/useSettings'

export const useSetupChecklist = (unitId: string | null) => {
  const menu = useMenu(unitId)
  const openingHours = useOpeningHours(unitId)
  const settings = useSettings(unitId)
  const deliveryZones = useDeliveryZones(unitId)

  const steps = buildSetupSteps({
    productCount: menu.data?.data.length ?? 0,
    hoursCount: openingHours.hours.length,
    zonesCount: deliveryZones.zones.length,
    settings: settings.data,
  })
  const doneCount = steps.filter(({ isDone }) => isDone).length

  return {
    steps,
    doneCount,
    isComplete: doneCount === steps.length,
    isPending:
      menu.isPending ||
      openingHours.isPending ||
      settings.isPending ||
      deliveryZones.isPending,
  }
}
