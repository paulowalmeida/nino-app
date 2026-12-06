import { renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { usePaymentOrderToken } from './usePaymentOrderToken'
import { usePaymentOrderTokenMock } from './usePaymentOrderToken.mock'

const route = vi.hoisted(() => ({ token: undefined as string | undefined }))
const setSearchParams = vi.fn()
const writeLastOrder = vi.fn()

vi.mock('react-router', () => ({
  useSearchParams: () => [
    new URLSearchParams(route.token ? `token=${route.token}` : ''),
    setSearchParams,
  ],
}))
vi.mock('@utils/last-order', () => ({
  readGuestOrder: () => ({ token: usePaymentOrderTokenMock.storedToken }),
  writeLastOrder: (...args: unknown[]) => writeLastOrder(...args),
}))

describe('usePaymentOrderToken', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    route.token = usePaymentOrderTokenMock.routeToken
  })

  it('stores the token from the address and removes it from there', () => {
    const { result } = renderHook(() =>
      usePaymentOrderToken(
        usePaymentOrderTokenMock.orderId,
        usePaymentOrderTokenMock.slug
      )
    )

    expect(result.current).toBe(usePaymentOrderTokenMock.routeToken)
    expect(writeLastOrder).toHaveBeenCalledWith({
      orderId: usePaymentOrderTokenMock.orderId,
      token: usePaymentOrderTokenMock.routeToken,
      slug: usePaymentOrderTokenMock.slug,
    })
    expect(setSearchParams).toHaveBeenCalledWith(new URLSearchParams(), {
      replace: true,
    })
  })

  it('falls back to the token kept on this device', () => {
    route.token = undefined

    const { result } = renderHook(() =>
      usePaymentOrderToken(
        usePaymentOrderTokenMock.orderId,
        usePaymentOrderTokenMock.slug
      )
    )

    expect(result.current).toBe(usePaymentOrderTokenMock.storedToken)
    expect(writeLastOrder).not.toHaveBeenCalled()
  })
})
