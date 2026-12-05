import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CheckoutReceiptLine } from './CheckoutReceiptLine'
import { checkoutReceiptLineMock } from './CheckoutReceiptLine.mock'

describe('CheckoutReceiptLine', () => {
  it('opens the add-ons and note of an item on click', () => {
    // Arrange
    render(<CheckoutReceiptLine line={checkoutReceiptLineMock.withDetails} />)
    const toggle = screen.getByRole('button', { name: /X-Bacon/ })

    // Act
    fireEvent.click(toggle)

    // Assert
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Bacon extra')).toBeInTheDocument()
    expect(screen.getByText('Obs.: Sem cebola')).toBeInTheDocument()
  })

  it('keeps an item without details as plain text', () => {
    // Arrange / Act
    render(<CheckoutReceiptLine line={checkoutReceiptLineMock.plain} />)

    // Assert
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByText('Refri lata')).toBeInTheDocument()
  })
})
