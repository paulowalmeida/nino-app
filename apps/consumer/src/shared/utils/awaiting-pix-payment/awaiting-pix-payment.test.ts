import { describe, expect, it } from 'vitest'

import { isAwaitingPixPayment } from './awaiting-pix-payment'
import { awaitingPixOrderMock } from './awaiting-pix-payment.mock'

describe('isAwaitingPixPayment', () => {
  it('is true for an unpaid online Pix order not yet sent to the store', () => {
    expect(isAwaitingPixPayment(awaitingPixOrderMock)).toBe(true)
  })

  it('is false once the order is cancelled', () => {
    expect(
      isAwaitingPixPayment({ ...awaitingPixOrderMock, status: 'CANCELLED' })
    ).toBe(false)
  })

  it('is false once the Pix is paid', () => {
    expect(
      isAwaitingPixPayment({
        ...awaitingPixOrderMock,
        details: { ...awaitingPixOrderMock.details, paymentStatus: 'PAID' },
      })
    ).toBe(false)
  })

  it('is false for payment on delivery', () => {
    expect(
      isAwaitingPixPayment({
        ...awaitingPixOrderMock,
        details: {
          ...awaitingPixOrderMock.details,
          paymentMethod: 'PIX_ON_DELIVERY',
        },
      })
    ).toBe(false)
  })

  it('is false without an order', () => {
    expect(isAwaitingPixPayment(undefined)).toBe(false)
  })
})
