import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

import { CheckoutHeader } from './CheckoutHeader'
import { checkoutHeaderMock } from './CheckoutHeader.mock'

describe('CheckoutHeader', () => {
  it('identifies the checkout and links back to the menu', () => {
    render(
      <MemoryRouter>
        <CheckoutHeader {...checkoutHeaderMock} />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: 'Finalizar pedido' })
    ).toBeInTheDocument()
    expect(screen.getByText(checkoutHeaderMock.storeName)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Voltar à loja' })).toHaveAttribute(
      'href',
      checkoutHeaderMock.backHref
    )
  })

  it('steps back instead of leaving once past the first step', () => {
    const onBackStep = vi.fn()
    render(
      <MemoryRouter>
        <CheckoutHeader {...checkoutHeaderMock} onBackStep={onBackStep} />
      </MemoryRouter>
    )

    fireEvent.click(
      screen.getByRole('link', { name: 'Voltar à etapa anterior' })
    )

    expect(onBackStep).toHaveBeenCalledOnce()
  })
})
