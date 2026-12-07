import { describe, expect, it } from 'vitest'

import type { SetupSources } from '@pages/Overview/types/SetupSources.type'

import { buildSetupSteps } from './setup-steps'
import { setupSourcesMock } from './setup-steps.mock'

const sources = setupSourcesMock as unknown as SetupSources

const doneKeys = (overrides: Partial<SetupSources> = {}) =>
  buildSetupSteps({ ...sources, ...overrides })
    .filter(({ isDone }) => isDone)
    .map(({ key }) => key)

describe(buildSetupSteps.name, () => {
  it('marks every required step done for a store that can sell', () => {
    expect(doneKeys()).toEqual(['product', 'hours', 'fulfillment', 'payment'])
  })

  it('needs a delivery zone when pickup is off', () => {
    const deliveryOnly = {
      ...sources.settings!,
      isPickupEnabled: false,
      isDeliveryEnabled: true,
    }

    expect(doneKeys({ settings: deliveryOnly })).not.toContain('fulfillment')
    expect(doneKeys({ settings: deliveryOnly, zonesCount: 1 })).toContain(
      'fulfillment'
    )
  })

  it('counts the team as invited only beyond the owner', () => {
    expect(doneKeys({ staffCount: 2, hasLogo: true })).toEqual(
      expect.arrayContaining(['brand', 'team'])
    )
  })
})
