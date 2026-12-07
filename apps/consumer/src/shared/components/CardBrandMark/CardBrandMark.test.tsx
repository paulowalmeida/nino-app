import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CardBrandMark } from './CardBrandMark'
import { cardBrandMarkCases } from './CardBrandMark.mock'

describe('CardBrandMark', () => {
  it.each(cardBrandMarkCases)('names the %s mark', (brand, name) => {
    render(<CardBrandMark brand={brand} />)

    expect(screen.getByRole('img', { name })).toBeInTheDocument()
  })

  it('falls back to a plain card when the brand is unknown', () => {
    render(<CardBrandMark brand={null} />)

    expect(screen.getByRole('img', { name: 'Cartão' })).toBeInTheDocument()
  })
})
