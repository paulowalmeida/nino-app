import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { AccountPayment } from './AccountPayment'
import { savedCardsMock } from './AccountPayment.mock'

const facade = vi.hoisted(() => ({
  value: {} as Record<string, unknown>,
}))

vi.mock(
  '@pages/AccountPayment/facades/useAccountPaymentFacade/useAccountPaymentFacade',
  () => ({ useAccountPaymentFacade: () => facade.value })
)

const removeSavedCard = vi.fn()

describe('AccountPayment', () => {
  beforeEach(() => {
    removeSavedCard.mockReset()
    facade.value = {
      savedCards: savedCardsMock,
      isSavedCardsPending: false,
      removeSavedCard,
      removingCardId: undefined,
    }
  })

  it('draws each saved card by brand and last digits', () => {
    render(<AccountPayment />)

    expect(
      screen.getByRole('img', { name: 'Visa terminado em 4444' })
    ).toBeInTheDocument()
    expect(screen.getByText('vence 12/30')).toBeInTheDocument()
  })

  it('removes a card only after the confirmation', () => {
    render(<AccountPayment />)

    screen.getByRole('button', { name: 'Remover' }).click()
    expect(removeSavedCard).not.toHaveBeenCalled()
  })

  it('explains how to save a card when there is none', () => {
    facade.value = { ...facade.value, savedCards: [] }
    render(<AccountPayment />)

    expect(screen.getByText('Nenhum cartão salvo')).toBeInTheDocument()
  })

  it('holds the place of the cards while they load', () => {
    facade.value = { ...facade.value, isSavedCardsPending: true }
    render(<AccountPayment />)

    expect(screen.getByLabelText('Carregando cartões')).toBeInTheDocument()
  })
})
