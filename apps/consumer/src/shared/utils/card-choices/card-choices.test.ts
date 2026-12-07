import { describe, expect, it } from 'vitest'

import {
  cardChoiceExpiry,
  cardChoiceId,
  cardChoiceLast4,
  cardChoicesForUnit,
  storedChoiceForUnit,
} from './card-choices'
import {
  savedCardChoiceMock,
  savedCardMock,
  typedCardChoiceMock,
} from './card-choices.mock'

describe('card choices', () => {
  it('lists the typed card first, then the saved ones', () => {
    expect(
      cardChoicesForUnit('unit-1', [savedCardMock], typedCardChoiceMock)
    ).toEqual([typedCardChoiceMock, savedCardChoiceMock])
  })

  it('drops a typed card from another store', () => {
    expect(
      cardChoicesForUnit('unit-2', [], typedCardChoiceMock)
    ).toEqual([])
    expect(storedChoiceForUnit('unit-2', typedCardChoiceMock)).toBeNull()
  })

  it('shows only the last digits and the short expiry', () => {
    expect(cardChoiceLast4(typedCardChoiceMock)).toBe('1354')
    expect(cardChoiceExpiry(typedCardChoiceMock)).toBe('05/27')
    expect(cardChoiceId(savedCardChoiceMock)).toBe('card-1')
  })
})
