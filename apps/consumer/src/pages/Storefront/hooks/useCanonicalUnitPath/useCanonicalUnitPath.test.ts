import { createElement, type ReactNode } from 'react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'

import { renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { isStoreSubdomain } from '@shared/lib/resolve-slug/resolve-slug'

import { useCanonicalUnitPath } from './useCanonicalUnitPath'
import { canonicalUnitPathMock } from './useCanonicalUnitPath.mock'

vi.mock('@shared/lib/resolve-slug/resolve-slug')

const renderAt = (path: string) => {
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(
      MemoryRouter,
      { initialEntries: [path] },
      createElement(
        Routes,
        null,
        createElement(Route, { path: '/', element: children }),
        createElement(Route, { path: '/:slug', element: children }),
        createElement(Route, { path: '/produto/:id', element: children })
      )
    )
  return renderHook(
    () => {
      useCanonicalUnitPath(canonicalUnitPathMock.unitKey)
      return useLocation().pathname
    },
    { wrapper }
  )
}

describe('useCanonicalUnitPath', () => {
  it('puts the main unit name in a bare store address', () => {
    vi.mocked(isStoreSubdomain).mockReturnValue(true)

    expect(renderAt('/').result.current).toBe('/cidade-nova')
  })

  it('leaves an address that already names a unit or a page', () => {
    vi.mocked(isStoreSubdomain).mockReturnValue(true)

    expect(renderAt('/centro').result.current).toBe('/centro')
    expect(renderAt('/produto/1').result.current).toBe('/produto/1')
  })

  it('does nothing without a store in the address', () => {
    vi.mocked(isStoreSubdomain).mockReturnValue(false)

    expect(renderAt('/').result.current).toBe('/')
  })
})
