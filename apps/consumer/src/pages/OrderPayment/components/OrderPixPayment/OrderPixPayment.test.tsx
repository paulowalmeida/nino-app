import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { OrderPixPayment } from './OrderPixPayment'
import { orderPixPaymentMock } from './OrderPixPayment.mock'

const facade = vi.hoisted(() => ({
  value: {} as Record<string, unknown>,
}))
const retryPixCharge = vi.fn()

vi.mock(
  '@pages/order-payment/facades/useOrderPaymentFacade/useOrderPaymentFacade',
  () => ({ useOrderPaymentFacade: () => facade.value })
)

describe('OrderPixPayment', () => {
  beforeEach(() => {
    retryPixCharge.mockReset()
    facade.value = {
      pixCharge: orderPixPaymentMock.pixCharge,
      isPixPending: false,
      isPixError: false,
      retryPixCharge,
    }
  })

  it('shows the QR code, the copy-and-paste code and the waiting state', () => {
    render(<OrderPixPayment />)

    expect(screen.getByRole('status')).toHaveTextContent(
      'Aguardando o pagamento'
    )
    expect(screen.getByLabelText('QR code do Pix')).toBeInTheDocument()
    expect(
      screen.getByDisplayValue(orderPixPaymentMock.pixCharge.copyPaste)
    ).toBeInTheDocument()
  })

  it('offers a retry when the charge cannot be created', () => {
    facade.value = { ...facade.value, pixCharge: undefined, isPixError: true }
    render(<OrderPixPayment />)

    fireEvent.click(screen.getByRole('button', { name: 'Tentar de novo' }))
    expect(retryPixCharge).toHaveBeenCalled()
  })

  it('holds the place of the QR code while the charge is created', () => {
    facade.value = { ...facade.value, pixCharge: undefined, isPixPending: true }
    render(<OrderPixPayment />)

    expect(screen.getByLabelText('Gerando o Pix')).toBeInTheDocument()
  })
})
