import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useCounterFacade } from '@pages/Counter/facades/useCounterFacade/useCounterFacade'

import { CounterHeader } from './CounterHeader'
import { counterHeaderMock } from './CounterHeader.mock'

vi.mock('@pages/Counter/facades/useCounterFacade/useCounterFacade')

const mockMenu = (isMenuSuccess: boolean) =>
  vi.mocked(useCounterFacade).mockReturnValue({
    sections: [],
    isMenuPending: false,
    isMenuError: false,
    isMenuSuccess,
  } as unknown as ReturnType<typeof useCounterFacade>)

describe('CounterHeader', () => {
  beforeEach(() => mockMenu(true))

  it('renders the counter heading and description', () => {
    render(<CounterHeader />)
    expect(
      screen.getByRole('heading', { name: counterHeaderMock.title })
    ).toBeInTheDocument()
    expect(screen.getByText(/Monte o pedido/)).toBeInTheDocument()
  })

  it('keeps the header skeleton until the menu query settles', () => {
    mockMenu(false)

    const { container } = render(<CounterHeader />)

    expect(screen.getByRole('status')).toHaveTextContent('Carregando balcão')
    expect(
      container.querySelectorAll('[aria-hidden="true"]').length
    ).toBeGreaterThan(0)
  })
})
