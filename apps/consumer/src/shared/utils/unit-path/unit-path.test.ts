import { afterEach, describe, expect, it, vi } from 'vitest'

import { isStoreSubdomain } from '@shared/lib/resolve-slug/resolve-slug'

import { unitPath } from './unit-path'
import { unitPathMock } from './unit-path.mock'

vi.mock('@shared/lib/resolve-slug/resolve-slug')

const { companySlug, main, branch } = unitPathMock

describe(unitPath.name, () => {
  afterEach(() => vi.mocked(isStoreSubdomain).mockReset())

  it('puts the unit right after the company subdomain', () => {
    vi.mocked(isStoreSubdomain).mockReturnValue(true)

    expect(unitPath(companySlug, branch)).toBe('/shopping-boulevard')
    expect(unitPath(companySlug, main)).toBe('/cidade-nova')
  })

  it('keeps the company in the path outside a subdomain', () => {
    vi.mocked(isStoreSubdomain).mockReturnValue(false)

    expect(unitPath(companySlug, branch)).toBe('/burgao/shopping-boulevard')
    expect(unitPath(companySlug, main)).toBe('/burgao/cidade-nova')
  })
})
