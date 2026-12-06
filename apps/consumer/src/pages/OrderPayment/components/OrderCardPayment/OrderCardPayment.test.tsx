import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { CardPaymentFormValues } from '@pages/order-payment/types/card-payment-form-values.type'

import { OrderCardPayment } from './OrderCardPayment'
import { orderCardPaymentMock } from './OrderCardPayment.mock'

const facade = vi.hoisted(() => ({
  value: {} as Record<string, unknown>,
}))

vi.mock(
  '@pages/order-payment/facades/useOrderPaymentFacade/useOrderPaymentFacade',
  async () => {
    const { useForm } = await import('react-hook-form')
    return {
      useOrderPaymentFacade: () => ({
        ...facade.value,
        cardForm: useForm<CardPaymentFormValues>({
          defaultValues: { cardChoice: 'card-1', saveCard: true },
        }),
      }),
    }
  }
)

vi.mock('@pages/order-payment/components/NewCardFields/NewCardFields', () => ({
  NewCardFields: () => <p>campos do cartão</p>,
}))

const payWithCard = vi.fn((event?: { preventDefault: () => void }) =>
  event?.preventDefault()
)

const renderCardPayment = (overrides: Record<string, unknown> = {}) => {
  facade.value = {
    ...orderCardPaymentMock,
    isNewCard: false,
    canSaveCard: true,
    payWithCard,
    isPayingWithCard: false,
    cardPaymentError: undefined,
    ...overrides,
  }
  return render(<OrderCardPayment />)
}

describe('OrderCardPayment', () => {
  beforeEach(() => payWithCard.mockClear())

  it('offers the saved cards and pays the total with one tap', () => {
    renderCardPayment()

    expect(screen.getByRole('radio', { name: /Visa •••• 4444/ })).toBeChecked()
    expect(screen.queryByText('campos do cartão')).not.toBeInTheDocument()
    screen.getByRole('button', { name: /Pagar R\$\s62,80/ }).click()
    expect(payWithCard).toHaveBeenCalled()
  })

  it('asks for a new card and offers to save it for a signed-in customer', () => {
    renderCardPayment({ isNewCard: true, savedCards: [] })

    expect(screen.getByText('Dados do cartão')).toBeInTheDocument()
    expect(screen.getByText('campos do cartão')).toBeInTheDocument()
    expect(
      screen.getByText('Salvar este cartão nesta loja')
    ).toBeInTheDocument()
  })

  it('never offers to save the card of a guest', () => {
    renderCardPayment({
      isNewCard: true,
      savedCards: [],
      canSaveCard: false,
    })

    expect(
      screen.queryByText('Salvar este cartão nesta loja')
    ).not.toBeInTheDocument()
  })

  it('shows why the bank declined the card', () => {
    renderCardPayment({ cardPaymentError: 'Saldo insuficiente.' })

    expect(screen.getByRole('alert')).toHaveTextContent('Saldo insuficiente.')
  })

  it('locks the payment once the deadline is over', () => {
    renderCardPayment({
      countdown: { msLeft: 0, fractionLeft: 0, isUrgent: true, isOver: true },
    })

    expect(screen.getByRole('button', { name: /Pagar/ })).toBeDisabled()
  })
})
