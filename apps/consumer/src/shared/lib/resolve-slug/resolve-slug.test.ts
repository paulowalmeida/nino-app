import { afterEach, describe, expect, it } from 'vitest'

import { localStoreBasename, resolveSlug, resolveUnitKey } from './resolve-slug'
import { resolveSlugMock } from './resolve-slug.mock'

describe('resolveSlug', () => {
  afterEach(() => window.history.pushState({}, '', '/'))

  it('uses a path slug when the URL carries no company', () =>
    expect(resolveSlug(resolveSlugMock.pathSlug)).toBe('loja'))

  it('reads the company from the first local segment, like a subdomain', () => {
    window.history.pushState({}, '', resolveSlugMock.localUnitPath)

    expect(localStoreBasename()).toBe('/burgao')
    expect(resolveSlug('centro')).toBe('burgao')
    expect(resolveUnitKey({ slug: 'centro' })).toBe('centro')
  })

  it('opens the main unit at the local company root', () => {
    window.history.pushState({}, '', '/burgao')

    expect(resolveUnitKey({})).toBeUndefined()
  })
})
