import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { SignInSuccess } from './SignInSuccess'

describe('SignInSuccess', () => {
  it('announces that the number was confirmed', () => {
    // Act
    render(<SignInSuccess />)

    // Assert
    expect(screen.getByRole('status')).toHaveTextContent('Número confirmado')
  })
})
