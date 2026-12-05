import { render, screen } from '@testing-library/react'
import { renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router'
import { useForm } from 'react-hook-form'

import { useCheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import type { CheckoutFormValues } from '@pages/checkout/types/checkout/CheckoutFormValues.type'

import { GuestContactFields } from './GuestContactFields'
import { guestContactFieldsMock } from './GuestContactFields.mock'

vi.mock('@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade')

describe('GuestContactFields', () => {
  it('asks for the guest name and phone', () => {
    const { result } = renderHook(() =>
      useForm<CheckoutFormValues>({
        defaultValues: { guestPhone: '(91) 99999-9999' },
      })
    )
    vi.mocked(useCheckoutFacade).mockReturnValue({
      register: () => ({}),
      errors: {},
      control: result.current.control,
      consumer: null,
    } as never)

    render(
      <MemoryRouter initialEntries={['/demo/checkout']}>
        <GuestContactFields />
      </MemoryRouter>
    )

    expect(
      screen.getByLabelText(guestContactFieldsMock.nameLabel)
    ).toBeInTheDocument()
    expect(
      screen.getByLabelText(guestContactFieldsMock.phoneLabel)
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /entrar/i })).toHaveAttribute(
      'href',
      '/checkout?entrar=1'
    )
  })

  it('keeps the phone editable for an account without a confirmed phone', () => {
    const { result } = renderHook(() => useForm<CheckoutFormValues>())
    vi.mocked(useCheckoutFacade).mockReturnValue({
      register: () => ({}),
      errors: {},
      control: result.current.control,
      consumer: guestContactFieldsMock.consumerWithoutPhone,
    } as never)

    render(
      <MemoryRouter initialEntries={['/demo/checkout']}>
        <GuestContactFields />
      </MemoryRouter>
    )

    expect(
      screen.getByLabelText(guestContactFieldsMock.phoneLabel)
    ).not.toHaveAttribute('readonly')
    expect(
      screen.getByLabelText(guestContactFieldsMock.nameLabel)
    ).toHaveAttribute('readonly')
    expect(screen.queryByRole('link', { name: /entrar/i })).toBeNull()
  })
})
