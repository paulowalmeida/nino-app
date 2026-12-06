import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { OrderPayment } from './OrderPayment'
import { orderPaymentMock } from './OrderPayment.mock'

const facade = vi.hoisted(() => ({
  value: {} as Record<string, unknown>,
}))

vi.mock(
  '@pages/order-payment/facades/useOrderPaymentFacade/useOrderPaymentFacade',
  () => ({ useOrderPaymentFacade: () => facade.value })
)

vi.mock(
  '@pages/order-payment/components/OrderPixPayment/OrderPixPayment',
  () => ({ OrderPixPayment: () => <p>pix</p> })
)

vi.mock(
  '@pages/order-payment/components/OrderCardPayment/OrderCardPayment',
  () => ({ OrderCardPayment: () => <p>card</p> })
)

vi.mock('@pages/order-payment/components/PaymentTicket/PaymentTicket', () => ({
  PaymentTicket: ({ children }: { children: React.ReactNode }) => children,
}))

const TrackingProbe = () => {
  const state = useLocation().state as { justPlaced?: boolean } | null
  return <p>{state?.justPlaced ? 'tracking just placed' : 'tracking'}</p>
}

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/loja/pedido/order-1/pagamento']}>
      <Routes>
        <Route
          path="/loja/pedido/order-1/pagamento"
          element={<OrderPayment />}
        />
        <Route path="/loja/pedido/order-1" element={<TrackingProbe />} />
      </Routes>
    </MemoryRouter>
  )

describe('OrderPayment', () => {
  beforeEach(() => {
    facade.value = { ...orderPaymentMock, leaveForTracking: false, paid: false }
  })

  it('asks for the Pix while it is unpaid', () => {
    renderPage()

    expect(
      screen.getByRole('heading', { name: 'Pagamento' })
    ).toBeInTheDocument()
    expect(screen.getByText('pix')).toBeInTheDocument()
  })

  it('asks for the card on a card order', () => {
    facade.value = { ...facade.value, paymentMethod: 'CREDIT_CARD_ONLINE' }
    renderPage()

    expect(screen.getByText('card')).toBeInTheDocument()
    expect(screen.queryByText('pix')).not.toBeInTheDocument()
  })

  it('moves on to the tracking once the Pix is paid', () => {
    facade.value = { ...facade.value, leaveForTracking: true, paid: true }
    renderPage()

    expect(screen.getByText('tracking just placed')).toBeInTheDocument()
  })

  it('hands an expired order to the tracking without celebrating it', () => {
    facade.value = { ...facade.value, leaveForTracking: true }
    renderPage()

    expect(screen.getByText('tracking')).toBeInTheDocument()
  })
})
