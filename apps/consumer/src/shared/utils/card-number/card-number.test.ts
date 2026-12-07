import { describe, expect, it } from 'vitest'

import {
  detectCardBrand,
  isCardExpiryValid,
  maskCardExpiry,
  maskCardNumber,
  splitCardExpiry,
} from './card-number'

describe('card-number', () => {
  it('groups the number in fours while typing', () => {
    expect(maskCardNumber('44444444')).toBe('4444 4444')
    expect(maskCardNumber('4444 4444 4444 4444')).toBe('4444 4444 4444 4444')
  })

  it('groups an Amex number 4-6-5', () => {
    expect(maskCardNumber('378282246310005')).toBe('3782 822463 10005')
  })

  it.each([
    ['4111111111111111', 'VISA'],
    ['5500000000000004', 'MASTERCARD'],
    ['2221000000000009', 'MASTERCARD'],
    ['378282246310005', 'AMEX'],
    ['6062825624254001', 'HIPERCARD'],
    ['5067230000000000', 'ELO'],
    ['4011780000000000', 'ELO'],
  ])('reads %s as %s', (number, brand) => {
    expect(detectCardBrand(number)).toBe(brand)
  })

  it('does not guess a brand without digits', () => {
    expect(detectCardBrand('')).toBeNull()
  })

  it('formats and splits the expiry for the API', () => {
    expect(maskCardExpiry('1230')).toBe('12/30')
    expect(splitCardExpiry('12/30')).toEqual({
      expiryMonth: '12',
      expiryYear: '2030',
    })
  })

  it('accepts the card until the last day of its month', () => {
    const now = new Date(2026, 11, 31, 12)
    expect(isCardExpiryValid('12/26', now)).toBe(true)
    expect(isCardExpiryValid('11/26', now)).toBe(false)
    expect(isCardExpiryValid('13/30', now)).toBe(false)
    expect(isCardExpiryValid('1/3', now)).toBe(false)
  })
})
