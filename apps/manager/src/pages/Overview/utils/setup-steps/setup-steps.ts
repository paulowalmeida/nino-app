import { SETUP_STEPS } from '@pages/Overview/constants/overview.constants'
import type { SetupSources } from '@pages/Overview/types/SetupSources.type'
import type { SetupStep } from '@pages/Overview/types/SetupStep.type'

const isFulfillmentReady = ({ settings, zonesCount }: SetupSources) =>
  !!settings &&
  (settings.isPickupEnabled || (settings.isDeliveryEnabled && zonesCount > 0))

export const buildSetupSteps = (sources: SetupSources): SetupStep[] => {
  const doneByKey: Record<string, boolean> = {
    product: sources.productCount > 0,
    hours: sources.hoursCount > 0,
    fulfillment: isFulfillmentReady(sources),
    payment: (sources.settings?.acceptedPaymentMethods.length ?? 0) > 0,
    brand: sources.hasLogo,
    team: sources.staffCount > 1,
  }

  return SETUP_STEPS.map((step) => ({ ...step, isDone: doneByKey[step.key] }))
}
