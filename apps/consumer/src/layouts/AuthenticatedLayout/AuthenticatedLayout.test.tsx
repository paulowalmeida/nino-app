import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'
import { AuthenticatedLayout } from './AuthenticatedLayout'
import { authenticatedLayoutMock } from './AuthenticatedLayout.mock'

vi.mock('@shared/hooks/useConsumerSession/useConsumerSession')

const Storefront = () => {
  const { search } = useLocation()
  const params = new URLSearchParams(search)

  return (
    <p>
      Gaveta {params.get('entrar')} para voltar a {params.get('returnTo')}
    </p>
  )
}

const renderBoundary = (path = '/loja/conta/pedidos?status=aberto') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/:slug/conta" element={<AuthenticatedLayout />}>
          <Route path="pedidos" element={<p>Pedidos do cliente</p>} />
        </Route>
        <Route path="/:slug" element={<Storefront />} />
      </Routes>
    </MemoryRouter>
  )

describe('AuthenticatedLayout', () => {
  it('opens the sign-in drawer over the store, keeping the intended route', () => {
    vi.mocked(useConsumerSession).mockReturnValue({
      consumer: null,
      isPending: false,
    } as never)

    renderBoundary()

    expect(
      screen.getByText('Gaveta 1 para voltar a /loja/conta/pedidos?status=aberto')
    ).toBeInTheDocument()
  })

  it('renders the protected outlet for an authenticated consumer', () => {
    vi.mocked(useConsumerSession).mockReturnValue({
      consumer: authenticatedLayoutMock.consumer,
      isPending: false,
    } as never)

    renderBoundary()

    expect(screen.getByText('Pedidos do cliente')).toBeInTheDocument()
  })

  it('renders a pending state while the session is unresolved', () => {
    vi.mocked(useConsumerSession).mockReturnValue({
      consumer: null,
      isPending: true,
    } as never)

    renderBoundary()

    expect(screen.getByLabelText('Validando a sessão')).toHaveAttribute(
      'aria-busy',
      'true'
    )
  })
})
