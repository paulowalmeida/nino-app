import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { useCheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'

import { PaymentMethodFields } from './PaymentMethodFields'
import { paymentMethodFieldsMock } from './PaymentMethodFields.mock'

vi.mock('@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade')
vi.mock('react-hook-form', () => ({
  Controller: ({ render }: { render: (args: unknown) => unknown }) =>
    render({ field: { value: 'CASH', onChange: vi.fn() } }),
}))

const facadeWith = (overrides: Record<string, unknown>) =>
  vi.mocked(useCheckoutFacade).mockReturnValue({
    control: {},
    register: () => ({}),
    errors: {},
    paymentMethod: 'CASH',
    paymentOptions: ['CASH'],
    isDelivery: true,
    ...overrides,
  } as never)

describe('PaymentMethodFields', () => {
  it('shows the cash change field when cash is selected', () => {
    // Arrange
    facadeWith({})

    // Act
    render(<PaymentMethodFields />)

    // Assert
    expect(
      screen.getByText(paymentMethodFieldsMock.cashLabel)
    ).toBeInTheDocument()
    expect(
      screen.getByLabelText(paymentMethodFieldsMock.changeLabel)
    ).toBeInTheDocument()
  })

  it('lists in-person methods in a fixed order with how each one is paid', () => {
    // Arrange
    facadeWith({ paymentOptions: paymentMethodFieldsMock.inPersonOptions })

    // Act
    render(<PaymentMethodFields />)

    // Assert
    const group = screen.getByRole('radiogroup', { name: 'Pagar na entrega' })
    const labels = within(group)
      .getAllByRole('radio')
      .map((radio) => radio.closest('label')?.textContent)
    expect(labels).toEqual([
      'PixQR ou chave da loja na entrega',
      'Cartão de débitoNa maquininha do entregador',
      'DinheiroAvise se precisa de troco',
    ])
  })

  it('separates paying now in the app from paying on delivery', () => {
    // Arrange
    facadeWith({ paymentOptions: paymentMethodFieldsMock.mixedOptions })

    // Act
    render(<PaymentMethodFields />)

    // Assert
    expect(
      screen.getByRole('radiogroup', { name: 'Pagar agora pelo app' })
    ).toHaveTextContent('Pix')
    expect(
      screen.getByRole('radiogroup', { name: 'Pagar na entrega' })
    ).toHaveTextContent('Cartão de crédito')
  })

  it('speaks of pickup when the order is picked up', () => {
    // Arrange
    facadeWith({
      paymentOptions: paymentMethodFieldsMock.inPersonOptions,
      isDelivery: false,
    })

    // Act
    render(<PaymentMethodFields />)

    // Assert
    expect(
      screen.getByRole('radiogroup', { name: 'Pagar na retirada' })
    ).toHaveTextContent('Na maquininha da loja')
  })

  it('asks a guest paying by online Pix for the payer CPF', () => {
    // Arrange
    facadeWith({
      paymentMethod: 'PIX_ONLINE',
      paymentOptions: ['PIX_ONLINE'],
      consumer: null,
    })

    // Act
    render(<PaymentMethodFields />)

    // Assert
    expect(
      screen.getByLabelText(paymentMethodFieldsMock.cpfLabel)
    ).toBeInTheDocument()
  })

  it('does not ask for the CPF the account already has', () => {
    // Arrange
    facadeWith({
      paymentMethod: 'PIX_ONLINE',
      paymentOptions: ['PIX_ONLINE'],
      consumer: { cpf: '52998224725' },
    })

    // Act
    render(<PaymentMethodFields />)

    // Assert
    expect(
      screen.queryByLabelText(paymentMethodFieldsMock.cpfLabel)
    ).not.toBeInTheDocument()
  })
})
