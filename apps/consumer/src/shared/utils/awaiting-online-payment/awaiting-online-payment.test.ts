import { describe, expect, it } from 'vitest'

import { isAwaitingOnlinePayment } from './awaiting-online-payment'
import { awaitingOnlinePaymentOrderMock } from './awaiting-online-payment.mock'

describe('isAwaitingOnlinePayment', () => {
  it('is true for an unpaid online Pix order not yet sent to the store', () => {
    expect(isAwaitingOnlinePayment(awaitingOnlinePaymentOrderMock)).toBe(true)
  })

  it('is false once the order is cancelled', () => {
    expect(
      isAwaitingOnlinePayment({
        ...awaitingOnlinePaymentOrderMock,
        status: 'CANCELLED',
      })
    ).toBe(false)
  })

  it('is false once the Pix is paid', () => {
    expect(
      isAwaitingOnlinePayment({
        ...awaitingOnlinePaymentOrderMock,
        details: {
          ...awaitingOnlinePaymentOrderMock.details,
          paymentStatus: 'PAID',
        },
      })
    ).toBe(false)
  })

  it('is false for payment on delivery', () => {
    expect(
      isAwaitingOnlinePayment({
        ...awaitingOnlinePaymentOrderMock,
        details: {
          ...awaitingOnlinePaymentOrderMock.details,
          paymentMethod: 'PIX_ON_DELIVERY',
        },
      })
    ).toBe(false)
  })

  it('is true for an unpaid online card order', () => {
    expect(
      isAwaitingOnlinePayment({
        ...awaitingOnlinePaymentOrderMock,
        details: {
          ...awaitingOnlinePaymentOrderMock.details,
          paymentMethod: 'CREDIT_CARD_ONLINE',
        },
      })
    ).toBe(true)
  })

  it('is false without an order', () => {
    expect(isAwaitingOnlinePayment(undefined)).toBe(false)
  })
})
