import { describe, expect, it } from 'vitest'

import { countdownLabel } from './countdown-label'

describe('countdownLabel', () => {
  it('reads like a clock, rounding the second up', () => {
    expect(countdownLabel(15 * 60 * 1000)).toBe('15:00')
    expect(countdownLabel(125_000)).toBe('2:05')
    expect(countdownLabel(400)).toBe('0:01')
    expect(countdownLabel(0)).toBe('0:00')
  })
})
