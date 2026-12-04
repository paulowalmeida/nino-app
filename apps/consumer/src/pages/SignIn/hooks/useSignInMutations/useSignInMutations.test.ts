import { renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useCompleteProfile } from '@shared/hooks/useCompleteProfile/useCompleteProfile'
import { useRequestPhoneLink } from '@shared/hooks/useRequestPhoneLink/useRequestPhoneLink'
import { useVerifyPhoneLink } from '@shared/hooks/useVerifyPhoneLink/useVerifyPhoneLink'
import { useRequestOtp } from '@pages/sign-in/hooks/useRequestOtp/useRequestOtp'
import { useVerifyOtp } from '@pages/sign-in/hooks/useVerifyOtp/useVerifyOtp'

import { SIGNED_IN_HOLD_MS, useSignInMutations } from './useSignInMutations'
import { useSignInMutationsMock } from './useSignInMutations.mock'

const finish = vi.fn()
const requestMutate = vi.fn()
const verifyMutate = vi.fn()
const requestLinkMutate = vi.fn()
const verifyLinkMutate = vi.fn()
const completeProfileMutate = vi.fn()
vi.mock('@pages/sign-in/hooks/useRequestOtp/useRequestOtp')
vi.mock('@pages/sign-in/hooks/useVerifyOtp/useVerifyOtp')
vi.mock('@shared/hooks/useRequestPhoneLink/useRequestPhoneLink')
vi.mock('@shared/hooks/useVerifyPhoneLink/useVerifyPhoneLink')
vi.mock('@shared/hooks/useCompleteProfile/useCompleteProfile')

const renderMutations = (
  handlers: {
    onCodeRequested?: () => void
    goToCompleteProfile?: (name: string) => void
    onPhoneCodeRequested?: () => void
    onSignedIn?: () => void
  } = {},
  consumer: Parameters<typeof useSignInMutations>[2] = null,
  isOpen = true
) =>
  renderHook(() =>
    useSignInMutations(
      { isOpen, finish },
      {
        onCodeRequested: handlers.onCodeRequested ?? vi.fn(),
        goToCompleteProfile: handlers.goToCompleteProfile ?? vi.fn(),
        onPhoneCodeRequested: handlers.onPhoneCodeRequested ?? vi.fn(),
        onSignedIn: handlers.onSignedIn ?? vi.fn(),
      },
      consumer
    )
  )

describe('useSignInMutations', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    vi.mocked(useRequestOtp).mockReturnValue({
      mutate: requestMutate,
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useRequestOtp>)
    vi.mocked(useVerifyOtp).mockReturnValue({
      mutate: verifyMutate,
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useVerifyOtp>)
    vi.mocked(useRequestPhoneLink).mockReturnValue({
      mutate: requestLinkMutate,
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useRequestPhoneLink>)
    vi.mocked(useVerifyPhoneLink).mockReturnValue({
      mutate: verifyLinkMutate,
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useVerifyPhoneLink>)
    vi.mocked(useCompleteProfile).mockReturnValue({
      mutate: completeProfileMutate,
      isPending: false,
      isError: false,
    } as unknown as ReturnType<typeof useCompleteProfile>)
  })

  it('requests the code and advances the step on success', () => {
    // Arrange
    const onCodeRequested = vi.fn()
    const { result } = renderMutations({ onCodeRequested })

    // Act
    result.current.requestCode(useSignInMutationsMock.credentials)
    const [, options] = requestMutate.mock.calls[0]
    options.onSuccess()

    // Assert
    expect(requestMutate).toHaveBeenCalledWith(
      useSignInMutationsMock.credentials,
      expect.any(Object)
    )
    expect(onCodeRequested).toHaveBeenCalled()
  })

  it('shows the success step and then finishes for a completed account', () => {
    // Arrange
    vi.useFakeTimers()
    const onSignedIn = vi.fn()
    const { result } = renderMutations({ onSignedIn })

    // Act
    result.current.verifyCode(
      useSignInMutationsMock.credentials,
      useSignInMutationsMock.code
    )
    const [, options] = verifyMutate.mock.calls[0]
    options.onSuccess(useSignInMutationsMock.completedConsumer)

    // Assert
    expect(verifyMutate).toHaveBeenCalledWith(
      {
        credentials: useSignInMutationsMock.credentials,
        code: useSignInMutationsMock.code,
      },
      expect.any(Object)
    )
    expect(onSignedIn).toHaveBeenCalled()
    expect(finish).not.toHaveBeenCalled()
    vi.advanceTimersByTime(SIGNED_IN_HOLD_MS)
    expect(finish).toHaveBeenCalled()
    vi.useRealTimers()
  })



  it('sends an incomplete account to complete the profile instead', () => {
    // Arrange
    const goToCompleteProfile = vi.fn()
    const { result } = renderMutations({ goToCompleteProfile })

    // Act
    result.current.verifyCode(
      useSignInMutationsMock.credentials,
      useSignInMutationsMock.code
    )
    const [, options] = verifyMutate.mock.calls[0]
    options.onSuccess(useSignInMutationsMock.incompleteConsumer)

    // Assert
    expect(goToCompleteProfile).toHaveBeenCalledWith(
      useSignInMutationsMock.incompleteConsumer.name
    )
    expect(finish).not.toHaveBeenCalled()
  })

  it('finishes an already-completed session once the drawer opens', () => {
    // Arrange
    vi.useFakeTimers()

    // Act
    renderMutations({}, useSignInMutationsMock.completedConsumer)
    vi.advanceTimersByTime(SIGNED_IN_HOLD_MS)

    // Assert
    expect(finish).toHaveBeenCalled()
    vi.useRealTimers()
  })

  it('ignores an existing session while the drawer is closed', () => {
    // Arrange
    // Act
    renderMutations({}, useSignInMutationsMock.completedConsumer, false)

    // Assert
    expect(finish).not.toHaveBeenCalled()
  })

  it('sends an already-logged-in incomplete session to complete', () => {
    // Arrange
    const goToCompleteProfile = vi.fn()

    // Act
    renderMutations(
      { goToCompleteProfile },
      useSignInMutationsMock.incompleteConsumer
    )

    // Assert
    expect(goToCompleteProfile).toHaveBeenCalledWith(
      useSignInMutationsMock.incompleteConsumer.name
    )
  })


  it('requests a phone link code and advances the step on success', () => {
    // Arrange
    const onPhoneCodeRequested = vi.fn()
    const { result } = renderMutations({ onPhoneCodeRequested })

    // Act
    result.current.requestPhoneCode(useSignInMutationsMock.phone)
    const [, options] = requestLinkMutate.mock.calls[0]
    options.onSuccess()

    // Assert
    expect(requestLinkMutate).toHaveBeenCalledWith(
      { phone: useSignInMutationsMock.phone },
      expect.any(Object)
    )
    expect(onPhoneCodeRequested).toHaveBeenCalled()
  })

  it('finishes sign-in once the phone link code is verified', () => {
    // Arrange
    const { result } = renderMutations()

    // Act
    result.current.verifyPhoneCode(
      useSignInMutationsMock.phone,
      useSignInMutationsMock.code
    )
    const [, options] = verifyLinkMutate.mock.calls[0]
    options.onSuccess()

    // Assert
    expect(finish).toHaveBeenCalled()
  })

  it('finishes right away when the completed profile has no phone', () => {
    // Arrange
    const { result } = renderMutations()

    // Act
    result.current.finishProfile(useSignInMutationsMock.name, '')
    const [, options] = completeProfileMutate.mock.calls[0]
    options.onSuccess()

    // Assert
    expect(completeProfileMutate).toHaveBeenCalledWith(
      { name: useSignInMutationsMock.name },
      expect.any(Object)
    )
    expect(finish).toHaveBeenCalled()
  })

  it('asks for a phone code when the profile includes a phone', () => {
    // Arrange
    const { result } = renderMutations()

    // Act
    result.current.finishProfile(
      useSignInMutationsMock.name,
      useSignInMutationsMock.phone
    )
    const [, options] = completeProfileMutate.mock.calls[0]
    options.onSuccess()

    // Assert
    expect(requestLinkMutate).toHaveBeenCalledWith(
      { phone: useSignInMutationsMock.phone },
      expect.any(Object)
    )
    expect(finish).not.toHaveBeenCalled()
  })
})
