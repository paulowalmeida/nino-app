import { createElement, type ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { awaitingOnlinePaymentOrderMock } from '@utils/awaiting-online-payment/awaiting-online-payment.mock'

import { useOrderPixCharge } from './useOrderPixCharge'
import { useOrderPixChargeMock } from './useOrderPixCharge.mock'

const resolveGuestPixCharge = vi.fn()
const resolveMyPixCharge = vi.fn()
const session = vi.hoisted(() => ({ consumer: null as { id: string } | null }))

vi.mock('@shared/hooks/useConsumerSession/useConsumerSession', () => ({
  useConsumerSession: () => ({ consumer: session.consumer }),
}))

vi.mock('@shared/services/order/order.service', () => ({
  orderService: {
    resolveGuestPixCharge: (...args: unknown[]) =>
      resolveGuestPixCharge(...args),
    resolveMyPixCharge: (...args: unknown[]) => resolveMyPixCharge(...args),
  },
}))

const renderWithQueryClient = (hook: () => unknown) => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  const wrapper = ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children)
  return renderHook(hook, { wrapper })
}

describe('useOrderPixCharge', () => {
  beforeEach(() => {
    resolveGuestPixCharge.mockReset()
    resolveMyPixCharge.mockReset()
    session.consumer = null
    resolveGuestPixCharge.mockResolvedValue(useOrderPixChargeMock.pixCharge)
    resolveMyPixCharge.mockResolvedValue(useOrderPixChargeMock.pixCharge)
  })

  it('resolves the Pix charge of an unpaid order', async () => {
    const { result } = renderWithQueryClient(() =>
      useOrderPixCharge(
        useOrderPixChargeMock.orderId,
        useOrderPixChargeMock.token,
        awaitingOnlinePaymentOrderMock
      )
    )

    await waitFor(() =>
      expect(
        (result.current as ReturnType<typeof useOrderPixCharge>).pixCharge
      ).toEqual(useOrderPixChargeMock.pixCharge)
    )
    expect(resolveGuestPixCharge).toHaveBeenCalledWith(
      useOrderPixChargeMock.orderId,
      useOrderPixChargeMock.token
    )
  })

  it('charges a logged consumer through the account route', async () => {
    session.consumer = { id: 'consumer-1' }
    renderWithQueryClient(() =>
      useOrderPixCharge(
        useOrderPixChargeMock.orderId,
        undefined,
        awaitingOnlinePaymentOrderMock
      )
    )

    await waitFor(() =>
      expect(resolveMyPixCharge).toHaveBeenCalledWith(
        useOrderPixChargeMock.orderId
      )
    )
    expect(resolveGuestPixCharge).not.toHaveBeenCalled()
  })

  it('does not ask for a charge without token or session', () => {
    const { result } = renderWithQueryClient(() =>
      useOrderPixCharge(
        useOrderPixChargeMock.orderId,
        undefined,
        awaitingOnlinePaymentOrderMock
      )
    )

    expect(
      (result.current as ReturnType<typeof useOrderPixCharge>).awaitingPix
    ).toBe(false)
    expect(resolveGuestPixCharge).not.toHaveBeenCalled()
  })

  it('does not ask for a charge once the order is paid', () => {
    renderWithQueryClient(() =>
      useOrderPixCharge(
        useOrderPixChargeMock.orderId,
        useOrderPixChargeMock.token,
        {
          ...awaitingOnlinePaymentOrderMock,
          details: {
            ...awaitingOnlinePaymentOrderMock.details,
            paymentStatus: 'PAID',
          },
        }
      )
    )

    expect(resolveGuestPixCharge).not.toHaveBeenCalled()
  })
})
