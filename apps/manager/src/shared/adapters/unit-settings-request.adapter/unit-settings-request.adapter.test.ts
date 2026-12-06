import { describe, expect, it } from 'vitest'

import type { UpdateUnitSettingsRequest } from '@shared/types/settings/update-unit-settings-request.type'

import { toUpdateUnitSettingsRequest } from './unit-settings-request.adapter'
import { loadedUnitSettingsMock } from './unit-settings-request.adapter.mock'

describe('toUpdateUnitSettingsRequest', () => {
  it('sends only the fields the API accepts, as numbers', () => {
    const request = toUpdateUnitSettingsRequest(
      loadedUnitSettingsMock as unknown as UpdateUnitSettingsRequest
    )

    expect(request).not.toHaveProperty('id')
    expect(request).not.toHaveProperty('unitId')
    expect(request).not.toHaveProperty('createdAt')
    expect(request).not.toHaveProperty('deliveryFee')
    expect(request.acceptedPaymentMethods).toEqual(['PIX_ONLINE', 'CASH'])
    expect(request.serviceFeePercent).toBe(10)
    expect(request.cashbackPercent).toBe(0)
  })
})
