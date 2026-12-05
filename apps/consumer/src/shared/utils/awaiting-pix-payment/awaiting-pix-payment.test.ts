import { describe, expect, it } from 'vitest'

import { isAwaitingPixPayment } from './awaiting-pix-payment'
import { awaitingPixOrderMock } from './awaiting-pix-payment.mock'

describe('isAwaitingPixPayment', () => {
  it('is true for an accepted, unpaid online Pix order', () => {
    expect(isAwaitingPixPayment(awaitingPixOrderMock)).toBe(true)
  })

  it('is false before the store accepts the order', () => {
    expect(
      isAwaitingPixPayment({ ...awaitingPixOrderMock, status: 'PENDING' })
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
