import { describe, expect, it } from 'vitest'

import {
  savedCardChoiceMock,
  typedCardChoiceMock,
} from '@utils/card-choices/card-choices.mock'

import { cardChargeRequest } from './card-charge-request.adapter'

describe('cardChargeRequest', () => {
  it('sends only the id of a saved card', () => {
    expect(cardChargeRequest(savedCardChoiceMock)).toEqual({
      savedCardId: 'card-1',
    })
  })

  it('sends a typed card for this charge only', () => {
    expect(cardChargeRequest(typedCardChoiceMock)).toEqual({
      newCard: typedCardChoiceMock.card,
      saveCard: false,
    })
  })
})
