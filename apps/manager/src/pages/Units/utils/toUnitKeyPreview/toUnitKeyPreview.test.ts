import { describe, expect, it } from 'vitest'

import { toUnitKeyPreview } from './toUnitKeyPreview'
import {
  unitKeyPreviewCompanyMock,
  unitKeyPreviewNeighborhoodMock,
} from './toUnitKeyPreview.mock'

const preview = (name: string) =>
  toUnitKeyPreview(
    name,
    unitKeyPreviewCompanyMock,
    unitKeyPreviewNeighborhoodMock
  )

describe('toUnitKeyPreview', () => {
  it('drops the company name from the unit name', () => {
    expect(preview('Burgão do Nino — Centro')).toBe('centro')
  })

  it('keeps a name that does not repeat the company', () => {
    expect(preview('Shopping Boulevard')).toBe('shopping-boulevard')
  })

  it('falls back to the neighborhood', () => {
    expect(preview('')).toBe('cidade-nova')
    expect(preview('Burgão do Nino')).toBe('cidade-nova')
  })

  it('moves away from a storefront path', () => {
    expect(preview('Checkout')).toBe('checkout-unidade')
  })
})
