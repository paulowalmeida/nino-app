import { describe, expect, it } from 'vitest'

import { newCardRequest } from './new-card-request'
import { newCardFormValuesMock } from './new-card-request.mock'

describe('newCardRequest', () => {
  it('sends digits only and the four-digit year', () => {
    expect(newCardRequest(newCardFormValuesMock)).toEqual({
      holderName: 'ANA SOUZA',
      number: '4444444444444444',
      expiryMonth: '12',
      expiryYear: '2030',
      ccv: '123',
      holderCpf: '52998224725',
    })
  })
})
