import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

import { useSignInFacade } from '@pages/sign-in/facades/useSignInFacade/useSignInFacade'

import { SignInDrawer } from './SignInDrawer'
import { signInDrawerMock } from './SignInDrawer.mock'

vi.mock('@pages/sign-in/facades/useSignInFacade/useSignInFacade')
vi.mock('@shared/components/StoreTintScope/StoreTintScope', () => ({
  StoreTintScope: ({ children }: { children: React.ReactNode }) => children,
}))

const facadeWith = (overrides: Record<string, unknown>) =>
  vi.mocked(useSignInFacade).mockReturnValue({
    isOpen: true,
    close: vi.fn(),
    store: undefined,
    step: 'method',
    channel: 'phone',
    setChannel: vi.fn(),
    phone: '',
    setPhone: vi.fn(),
    email: '',
    setEmail: vi.fn(),
    code: '',
    setCode: vi.fn(),
    requestCode: vi.fn(),
    isRequesting: false,
    requestFailed: false,
    verifyCode: vi.fn(),
    isVerifying: false,
    verifyFailed: false,
    goToIdentify: vi.fn(),
    goToMethods: vi.fn(),
    googleFailed: false,
    reset: vi.fn(),
    ...overrides,
  } as unknown as ReturnType<typeof useSignInFacade>)

const renderDrawer = (state?: unknown) =>
  render(
    <MemoryRouter initialEntries={[{ pathname: '/', state }]}>
      <SignInDrawer />
    </MemoryRouter>
  )

describe('SignInDrawer', () => {
  it('renders the method choice first', async () => {
    // Arrange
    facadeWith({ step: 'method' })

    // Act
    renderDrawer()

    // Assert
    expect(
      await screen.findByText(signInDrawerMock.identifyTitle)
    ).toBeInTheDocument()
    expect(screen.queryByText('Digite o código')).not.toBeInTheDocument()
  })

  it('renders the code step once it is reached', async () => {
    // Arrange
    facadeWith({ step: 'code' })

    // Act
    renderDrawer()

    // Assert
    expect(await screen.findByText('Digite o código')).toBeInTheDocument()
    expect(
      screen.queryByText(signInDrawerMock.identifyTitle)
    ).not.toBeInTheDocument()
  })

  it('stays closed while the sign-in param is absent', () => {
    // Arrange
    facadeWith({ isOpen: false })

    // Act
    renderDrawer()

    // Assert
    expect(
      screen.queryByText(signInDrawerMock.identifyTitle)
    ).not.toBeInTheDocument()
  })

  it('starts at the method choice when coming from checkout', async () => {
    // Arrange
    const reset = vi.fn()
    const goToIdentify = vi.fn()
    facadeWith({ reset, goToIdentify })

    // Act
    renderDrawer({ checkoutName: signInDrawerMock.checkoutName })

    // Assert
    expect(reset).toHaveBeenCalled()
    expect(goToIdentify).not.toHaveBeenCalled()
    expect(
      await screen.findByText(signInDrawerMock.identifyTitle)
    ).toBeInTheDocument()
  })

  it('does not reset the flow while closed', () => {
    // Arrange
    const reset = vi.fn()
    facadeWith({ isOpen: false, reset })

    // Act
    renderDrawer()

    // Assert
    expect(reset).not.toHaveBeenCalled()
  })
})
