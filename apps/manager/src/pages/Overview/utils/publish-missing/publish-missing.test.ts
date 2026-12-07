import { describe, expect, it } from 'vitest'

import { ApiError } from '@nino/lib/utils/api-error'

import { publishMissingSteps } from './publish-missing'
import { publishMissingBodyMock } from './publish-missing.mock'

describe(publishMissingSteps.name, () => {
  it('names the steps the API says are still missing', () => {
    const error = new ApiError(422, 'x', publishMissingBodyMock)

    expect(publishMissingSteps(error)).toEqual([
      'Cadastre o primeiro produto',
      'Configure entrega ou retirada',
    ])
  })

  it('stays empty for any other failure', () => {
    expect(publishMissingSteps(new ApiError(500, 'x'))).toEqual([])
    expect(publishMissingSteps(new Error('offline'))).toEqual([])
    expect(publishMissingSteps(null)).toEqual([])
  })
})
