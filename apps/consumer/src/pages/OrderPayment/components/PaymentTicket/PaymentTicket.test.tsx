import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { PaymentTicket } from './PaymentTicket'
import { paymentTicketMock } from './PaymentTicket.mock'

const facade = vi.hoisted(() => ({
  value: {} as Record<string, unknown>,
}))

vi.mock(
  '@pages/order-payment/facades/useOrderPaymentFacade/useOrderPaymentFacade',
  () => ({ useOrderPaymentFacade: () => facade.value })
)

describe('PaymentTicket', () => {
  beforeEach(() => {
    facade.value = paymentTicketMock
  })

  it('shows the total and the time left to pay above the payment method', () => {
    render(<PaymentTicket>metodo</PaymentTicket>)

    expect(screen.getByText(/62,80/)).toBeInTheDocument()
    expect(screen.getByRole('timer')).toHaveTextContent('14:32para pagar')
    expect(screen.getByText('metodo')).toBeInTheDocument()
  })

  it('tells the deadline is over', () => {
    facade.value = {
      ...paymentTicketMock,
      countdown: { msLeft: 0, fractionLeft: 0, isUrgent: true, isOver: true },
    }
    render(<PaymentTicket>metodo</PaymentTicket>)

    expect(screen.getByRole('timer')).toHaveTextContent('prazo encerrado')
  })
})
