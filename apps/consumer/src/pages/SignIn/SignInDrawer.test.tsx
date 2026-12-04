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

  it('opens phone identification with the number carried from checkout', () => {
    // Arrange
    const reset = vi.fn()
    const setChannel = vi.fn()
    const setPhone = vi.fn()
    const goToIdentify = vi.fn()
    facadeWith({ reset, setChannel, setPhone, goToIdentify })

    // Act
    renderDrawer({ phone: signInDrawerMock.phone })

    // Assert
    expect(reset).toHaveBeenCalled()
    expect(setChannel).toHaveBeenCalledWith('phone')
    expect(setPhone).toHaveBeenCalledWith(signInDrawerMock.phone)
    expect(goToIdentify).toHaveBeenCalled()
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
