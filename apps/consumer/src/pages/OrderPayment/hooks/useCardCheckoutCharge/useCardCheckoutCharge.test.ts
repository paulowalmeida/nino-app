import { renderHook } from '@testing-library/react'
import { StrictMode } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { useCardCheckoutCharge } from './useCardCheckoutCharge'
import { useCardCheckoutChargeMock } from './useCardCheckoutCharge.mock'

const mutate = vi.hoisted(() => vi.fn())

vi.mock(
  '@pages/order-payment/hooks/useOrderCardPayment/useOrderCardPayment',
  () => ({
    useOrderCardPayment: () => ({
      mutate,
      isPending: false,
      isSuccess: false,
      isIdle: true,
      error: null,
    }),
  })
)
vi.mock('@shared/states/card-choice/card-choice.state', () => ({
  useCardChoiceStore: (select: (state: unknown) => unknown) =>
    select({
      cardChoice: useCardCheckoutChargeMock.savedChoice,
      forgetCard: () => undefined,
    }),
}))

describe('useCardCheckoutCharge', () => {
  it('charges the order once across remounts and StrictMode', () => {
    const useCharge = () =>
      useCardCheckoutCharge(
        useCardCheckoutChargeMock.orderId,
        undefined,
        useCardCheckoutChargeMock.savedChoice.unitId
      )

    renderHook(useCharge, { wrapper: StrictMode })
    renderHook(useCharge, { wrapper: StrictMode })
    const { result } = renderHook(useCharge)

    expect(mutate).toHaveBeenCalledTimes(1)
    expect(result.current.isValidatingCard).toBe(false)
  })
})
