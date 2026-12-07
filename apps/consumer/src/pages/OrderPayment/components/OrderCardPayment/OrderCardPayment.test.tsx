import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { OrderCardPayment } from './OrderCardPayment'
import { orderCardPaymentMock } from './OrderCardPayment.mock'

const charge = vi.hoisted(() => ({
  value: {} as Record<string, unknown>,
}))
const cardPicker = vi.hoisted(() => vi.fn())

vi.mock(
  '@pages/order-payment/hooks/useCardCheckoutCharge/useCardCheckoutCharge',
  () => ({ useCardCheckoutCharge: () => charge.value })
)

const renderCardPayment = () =>
  render(
    <OrderCardPayment
      orderId="order-1"
      token="token-1"
      unitId={orderCardPaymentMock.unitId}
      totalAmount={orderCardPaymentMock.totalAmount}
    />
  )
vi.mock('@shared/components/CardPicker/CardPicker', () => ({
  CardPicker: (props: Record<string, unknown>) => {
    cardPicker(props)
    return <p>{String(props.declineMessage ?? 'lista de cartões')}</p>
  },
}))

describe('OrderCardPayment', () => {
  beforeEach(() => {
    cardPicker.mockClear()
    charge.value = {
      cardDeclineMessage: orderCardPaymentMock.cardDeclineMessage,
      isValidatingCard: false,
      isPayingWithCard: false,
      payWithCard: vi.fn(),
    }
  })

  it('validates the payment while the bank answers', () => {
    charge.value = { ...charge.value, isValidatingCard: true }

    renderCardPayment()

    expect(
      screen.getByRole('heading', { name: 'Validando pagamento' })
    ).toBeInTheDocument()
    expect(cardPicker).not.toHaveBeenCalled()
  })

  it('brings the cards back with the decline reason', () => {
    renderCardPayment()

    expect(screen.getByText('Saldo insuficiente.')).toBeInTheDocument()
    expect(cardPicker).toHaveBeenCalledWith(
      expect.objectContaining({
        unitId: 'unit-1',
        confirmLabel: expect.stringContaining('Pagar'),
      })
    )
  })
})
