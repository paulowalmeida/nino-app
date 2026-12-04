import type { ReactNode } from 'react'
import { act, renderHook } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router'
import { describe, expect, it } from 'vitest'

import { useSignInDrawerRoute } from './useSignInDrawerRoute'
import { useSignInDrawerRouteMock } from './useSignInDrawerRoute.mock'

const renderRoute = (path: string) =>
  renderHook(
    () => {
      const location = useLocation()
      return { ...useSignInDrawerRoute(), location }
    },
    {
      wrapper: ({ children }: { children: ReactNode }) => (
        <MemoryRouter initialEntries={[path]}>{children}</MemoryRouter>
      ),
    }
  )

const currentPath = (result: ReturnType<typeof renderRoute>['result']) =>
  `${result.current.location.pathname}${result.current.location.search}`

describe('useSignInDrawerRoute', () => {
  it('reads the drawer as closed without the sign-in param', () => {
    // Arrange
    // Act
    const { result } = renderRoute(useSignInDrawerRouteMock.closed)

    // Assert
    expect(result.current.isRequested).toBe(false)
  })

  it('closes back to the same screen, keeping its own query', () => {
    // Arrange
    const { result } = renderRoute(useSignInDrawerRouteMock.openOverCheckout)
    expect(result.current.isRequested).toBe(true)

    // Act
    act(() => result.current.close())

    // Assert
    expect(currentPath(result)).toBe('/padaria-boa/checkout?cupom=PRIMEIRA')
    expect(result.current.isRequested).toBe(false)
  })

  it('finishes on the protected route the guard asked for', () => {
    // Arrange
    const { result } = renderRoute(useSignInDrawerRouteMock.openFromGuard)

    // Act
    act(() => result.current.finish())

    // Assert
    expect(currentPath(result)).toBe('/padaria-boa/conta/pedidos')
  })

  it('finishes by closing when the return destination is external', () => {
    // Arrange
    const { result } = renderRoute(
      useSignInDrawerRouteMock.openWithExternalReturn
    )

    // Act
    act(() => result.current.finish())

    // Assert
    expect(currentPath(result)).toBe('/padaria-boa')
  })

  it('reports the google failure carried by the api redirect', () => {
    // Arrange
    // Act
    const { result } = renderRoute(useSignInDrawerRouteMock.googleFailure)

    // Assert
    expect(result.current.googleFailed).toBe(true)
  })
})
