import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import type { CardPicker } from '@custom_types/payment/card-picker.type'

import { NewCardForm } from './NewCardForm'
import { newCardFormPickerMock } from './NewCardForm.mock'

describe('NewCardForm', () => {
  it('keeps the card submit away from the checkout form around it', () => {
    const submitCheckout = vi.fn((event: { preventDefault: () => void }) =>
      event.preventDefault()
    )
    const picker = {
      ...newCardFormPickerMock,
      addCard: vi.fn(),
    } as unknown as CardPicker

    render(
      <form onSubmit={submitCheckout}>
        <NewCardForm picker={picker} />
      </form>
    )
    fireEvent.click(screen.getByRole('button', { name: 'Continuar' }))

    expect(submitCheckout).not.toHaveBeenCalled()
  })
})
