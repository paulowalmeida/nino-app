import { describe, expect, it } from 'vitest'

import { typedCardChoiceMock } from '@utils/card-choices/card-choices.mock'

import { isMissingOnlineCard } from './missing-online-card'

describe('isMissingOnlineCard', () => {
  it('asks for a card only for the online card method', () => {
    expect(isMissingOnlineCard('CREDIT_CARD_ONLINE', 'unit-1', null)).toBe(true)
    expect(isMissingOnlineCard('CASH', 'unit-1', null)).toBe(false)
  })

  it('accepts a card chosen at this store', () => {
    expect(
      isMissingOnlineCard('CREDIT_CARD_ONLINE', 'unit-1', typedCardChoiceMock)
    ).toBe(false)
    expect(
      isMissingOnlineCard('CREDIT_CARD_ONLINE', 'unit-2', typedCardChoiceMock)
    ).toBe(true)
  })
})
