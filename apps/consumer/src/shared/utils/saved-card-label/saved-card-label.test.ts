import { describe, expect, it } from 'vitest'

import { visaSavedCardMock } from './saved-card-label.mock'

import {
  cardBrandName,
  savedCardExpiryLabel,
  savedCardLabel,
} from './saved-card-label'

describe('saved-card-label', () => {
  it('names the card by brand and last digits', () => {
    expect(savedCardLabel(visaSavedCardMock)).toBe('Visa •••• 4444')
    expect(savedCardExpiryLabel(visaSavedCardMock)).toBe('vence 12/30')
  })

  it('falls back to a generic name for an unknown brand', () => {
    expect(cardBrandName('UNKNOWN')).toBe('Cartão')
    expect(cardBrandName('MASTERCARD')).toBe('Mastercard')
  })
})
