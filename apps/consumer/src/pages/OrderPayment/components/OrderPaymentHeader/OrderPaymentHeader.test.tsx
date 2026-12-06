import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'

import { OrderPaymentHeader } from './OrderPaymentHeader'
import { orderPaymentHeaderMock } from './OrderPaymentHeader.mock'

describe('OrderPaymentHeader', () => {
  it('names the step and the order', () => {
    render(
      <MemoryRouter>
        <OrderPaymentHeader {...orderPaymentHeaderMock} />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: 'Pagamento' })
    ).toBeInTheDocument()
    expect(screen.getByText('Pedido #72')).toBeInTheDocument()
    expect(screen.getByLabelText('Voltar para a loja')).toHaveAttribute(
      'href',
      '/loja'
    )
  })
})
