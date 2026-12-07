import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

import { useStorefrontFacade } from '@pages/Storefront/facades/useStorefrontFacade/useStorefrontFacade'
import { storefrontStoreMock as homeStoreMock } from '@pages/Storefront/Storefront.mock'

import { StoreIdentity } from './StoreIdentity'
import { storeIdentityMock } from './StoreIdentity.mock'
import styles from './StoreIdentity.module.css'

vi.mock(
  '@pages/Storefront/facades/useStorefrontFacade/useStorefrontFacade',
  () => ({
    useStorefrontFacade: vi.fn(),
  })
)
vi.mock('@hooks/useStoreHome/useStoreHome', () => ({
  useStoreHome: () => ({ showLogo: true }),
}))

describe('StoreIdentity', () => {
  it('hides the delivery estimate when ordering is unavailable', () => {
    vi.mocked(useStorefrontFacade).mockReturnValue({
      store: { ...homeStoreMock, isPaused: true },
      isHoursPending: false,
      hours: [],
      estimatedMinutes: storeIdentityMock.estimatedMinutes,
      setInfoOpen: vi.fn(),
    } as never)

    render(
      <MemoryRouter>
        <StoreIdentity />
      </MemoryRouter>
    )

    expect(screen.getByText('Fechado')).toBeInTheDocument()
    expect(
      screen.queryByText(`~${storeIdentityMock.estimatedMinutes} min`)
    ).not.toBeInTheDocument()

    expect(
      screen.queryByRole('button', { name: 'Detalhes da loja' })
    ).not.toBeInTheDocument()
  })

  it('keeps the identity below a custom banner', () => {
    vi.mocked(useStorefrontFacade).mockReturnValue({
      store: {
        ...homeStoreMock,
        bannerUrl: 'https://cdn.example/banner.png',
      },
      isHoursPending: false,
      hours: [],
      estimatedMinutes: storeIdentityMock.estimatedMinutes,
      setInfoOpen: vi.fn(),
    } as never)

    const { container } = render(
      <MemoryRouter>
        <StoreIdentity />
      </MemoryRouter>
    )

    expect(container.querySelector(`.${styles.identityRow}`)).toHaveClass(
      styles.afterCustomBanner
    )
  })
})
