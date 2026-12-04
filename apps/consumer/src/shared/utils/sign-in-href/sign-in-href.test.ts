import { describe, expect, it } from 'vitest'

import {
  buildSignInHref,
  removeSignInParams,
  safeReturnTo,
} from './sign-in-href'
import { signInHrefMock } from './sign-in-href.mock'

describe('buildSignInHref', () => {
  it('opens the drawer over the current screen', () => {
    // Arrange
    // Act
    const href = buildSignInHref(signInHrefMock.checkout)

    // Assert
    expect(href).toBe('/padaria-boa/checkout?entrar=1')
  })

  it('keeps the current query and hash', () => {
    // Arrange
    // Act
    const href = buildSignInHref(signInHrefMock.productWithQuery)

    // Assert
    expect(href).toBe('/padaria-boa/produto/42?origem=busca&entrar=1#fotos')
  })

  it('carries the destination when sign-in must leave the screen', () => {
    // Arrange
    // Act
    const href = buildSignInHref('/padaria-boa', signInHrefMock.accountReturnTo)

    // Assert
    expect(href).toBe(
      '/padaria-boa?entrar=1&returnTo=%2Fpadaria-boa%2Fconta%2Fpedidos%3Fstatus%3Daberto'
    )
  })
})

describe('removeSignInParams', () => {
  it('drops only the sign-in params', () => {
    // Arrange
    // Act
    const search = removeSignInParams(signInHrefMock.openSearch)

    // Assert
    expect(search).toBe('?origem=busca')
  })

  it('returns an empty search when nothing else is left', () => {
    // Arrange
    // Act
    const search = removeSignInParams('?entrar=1')

    // Assert
    expect(search).toBe('')
  })
})

describe('safeReturnTo', () => {
  it('accepts an internal path', () => {
    expect(safeReturnTo(signInHrefMock.checkout)).toBe(signInHrefMock.checkout)
  })

  it.each(['https://evil.example', '//evil.example', null])(
    'rejects %s',
    (returnTo) => {
      expect(safeReturnTo(returnTo)).toBeNull()
    }
  )
})
