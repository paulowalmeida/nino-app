import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

import { useStoreTheme } from '@shared/hooks/useStoreTheme/useStoreTheme'
import { StoreLayout } from './StoreLayout'
import { storeLayoutMock } from './StoreLayout.mock'

vi.mock('@shared/hooks/useStoreTheme/useStoreTheme')
vi.mock('@pages/sign-in/SignInDrawer', () => ({
  SignInDrawer: () => <p>Gaveta de login</p>,
}))

describe('StoreLayout', () => {
  it('provides the store tint and renders its route outlet', () => {
    vi.mocked(useStoreTheme).mockReturnValue(storeLayoutMock.tint)

    render(
      <MemoryRouter>
        <Routes>
          <Route element={<StoreLayout />}>
            <Route index element={<p>Conteúdo da loja</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    )

    expect(screen.getByText('Conteúdo da loja').parentElement).toHaveStyle({
      '--store-tint': storeLayoutMock.tint,
    })
  })

  it('keeps the sign-in drawer available on every store route', () => {
    vi.mocked(useStoreTheme).mockReturnValue(storeLayoutMock.tint)

    render(
      <MemoryRouter>
        <Routes>
          <Route element={<StoreLayout />}>
            <Route index element={<p>Conteúdo da loja</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    )

    expect(screen.getByText('Gaveta de login')).toBeInTheDocument()
  })
})
