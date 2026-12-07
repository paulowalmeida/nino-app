import { renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useOrderPaymentFacade } from './useOrderPaymentFacade'
import { useOrderPaymentFacadeMock } from './useOrderPaymentFacade.mock'

const route = vi.hoisted(() => ({ token: 'token-1' as string | undefined }))
const orderStatus = vi.hoisted(() => ({
  value: { data: undefined as unknown, isPending: true },
}))
const session = vi.hoisted(() => ({
  value: { consumer: null, isPending: false },
}))
const setSearchParams = vi.fn()
const writeLastOrder = vi.fn()

vi.mock('react-router', () => ({
  useParams: () => ({ slug: 'loja', orderId: 'order-1' }),
  useSearchParams: () => [
    new URLSearchParams(route.token ? `token=${route.token}` : ''),
    setSearchParams,
  ],
}))
vi.mock('@utils/last-order', () => ({
  readGuestOrder: () => null,
  writeLastOrder: (...args: unknown[]) => writeLastOrder(...args),
}))
vi.mock('@utils/resolve-back-href', () => ({
  resolveBackHref: () => useOrderPaymentFacadeMock.backHref,
}))
vi.mock('@shared/hooks/useConsumerSession/useConsumerSession', () => ({
  useConsumerSession: () => session.value,
}))
vi.mock('@hooks/useGuestOrderStatus/useGuestOrderStatus', () => ({
  useGuestOrderStatus: () => orderStatus.value,
}))
vi.mock(
  '@pages/order-payment/hooks/useOrderPixCharge/useOrderPixCharge',
  () => ({ useOrderPixCharge: () => ({ awaitingPix: true }) })
)
vi.mock(
  '@pages/order-payment/hooks/useCardCheckoutCharge/useCardCheckoutCharge',
  () => ({
    useCardCheckoutCharge: () => ({
      isValidatingCard: false,
      cardDeclineMessage: undefined,
      isPayingWithCard: false,
      payWithCard: vi.fn(),
    }),
  })
)
vi.mock('@shared/hooks/useStore/useStore', () => ({
  useStore: () => ({ store: { id: 'unit-1' } }),
}))

describe('useOrderPaymentFacade', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    route.token = 'token-1'
    orderStatus.value = { data: undefined, isPending: true }
  })

  it('keeps the guest token and drops it from the address', () => {
    const { result } = renderHook(() => useOrderPaymentFacade())

    expect(writeLastOrder).toHaveBeenCalledWith({
      orderId: 'order-1',
      token: 'token-1',
      slug: 'loja',
    })
    expect(setSearchParams).toHaveBeenCalledWith(new URLSearchParams(), {
      replace: true,
    })
    expect(result.current.leaveForTracking).toBe(false)
  })

  it('stays while the Pix is open', () => {
    orderStatus.value = {
      data: useOrderPaymentFacadeMock.awaitingOrder,
      isPending: false,
    }

    const { result } = renderHook(() => useOrderPaymentFacade())

    expect(result.current.leaveForTracking).toBe(false)
    expect(result.current.orderNumber).toBe(72)
  })

  it('leaves for the tracking once the Pix is paid', () => {
    orderStatus.value = {
      data: useOrderPaymentFacadeMock.paidOrder,
      isPending: false,
    }

    const { result } = renderHook(() => useOrderPaymentFacade())

    expect(result.current.leaveForTracking).toBe(true)
    expect(result.current.paid).toBe(true)
    expect(result.current.trackingHref).toBe('/loja/pedido/order-1')
  })

  it('lets the tracking explain a missing token or session', () => {
    route.token = undefined

    const { result } = renderHook(() => useOrderPaymentFacade())

    expect(result.current.leaveForTracking).toBe(true)
  })
})
