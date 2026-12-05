import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useForm } from 'react-hook-form'
import type { UseFormReturn } from 'react-hook-form'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

import type { CheckoutFormValues } from '@pages/checkout/types/checkout/CheckoutFormValues.type'
import { useCheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import type { CheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import { useStoreAddressSearch } from '@shared/hooks/useStoreAddressSearch/useStoreAddressSearch'

import { DeliveryAddressFields } from './DeliveryAddressFields'
import {
  addressPredictionMock,
  addressSearchResultMock,
  deliveryAddressFieldsMock,
} from './DeliveryAddressFields.mock'

vi.mock('@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade')
vi.mock('@shared/hooks/useStoreAddressSearch/useStoreAddressSearch')

/** WHY: o formulário real vem de `react-hook-form`, e o fluxo de endereço
 * depende de `useWatch`/`form.setValue` refletindo o valor digitado — um
 * `control`/`form` de mentira não reproduziria essa amarração. */
const Harness = ({
  zone,
  deliveryDiscount = 0,
  quoteError = false,
  onRetryQuote = vi.fn(),
  isAuthenticated = false,
  onForm,
}: {
  zone?: { name: string; fee: number }
  deliveryDiscount?: number
  quoteError?: boolean
  onRetryQuote?: () => void
  isAuthenticated?: boolean
  onForm?: (form: UseFormReturn<CheckoutFormValues>) => void
} = {}) => {
  const form = useForm<CheckoutFormValues>({
    defaultValues: { guestStreet: '', guestNumber: '' },
  })
  onForm?.(form)
  vi.mocked(useCheckoutFacade).mockReturnValue({
    form,
    control: form.control,
    register: form.register,
    errors: form.formState.errors,
    zone,
    deliveryDiscount,
    isQuoting: false,
    isDeliveryQuoteError: quoteError,
    retryDeliveryQuote: onRetryQuote,
    isAuthenticated,
    addresses: [],
    store: { id: 'store-1', state: 'PA' },
  } as unknown as CheckoutFacade)

  return <DeliveryAddressFields />
}

describe('DeliveryAddressFields', () => {
  const setup = (
    searchOverrides: Partial<ReturnType<typeof useStoreAddressSearch>> = {}
  ) => {
    vi.mocked(useStoreAddressSearch).mockReturnValue({
      suggestions: [],
      isSearching: false,
      resolveSelectedAddress: vi.fn(),
      isResolvingSelectedAddress: false,
      resolveAddressAtPoint: vi.fn(),
      ...searchOverrides,
      isSearchError: searchOverrides.isSearchError ?? false,
      retrySearch: searchOverrides.retrySearch ?? vi.fn(),
    })
  }

  it('asks for street and number, with no CEP-driven lookup', () => {
    setup()

    render(<Harness />)

    expect(screen.getByLabelText('Endereço')).toBeInTheDocument()
    expect(screen.getByLabelText('Número')).toBeInTheDocument()
    expect(screen.queryByText(/Buscando endereço pelo CEP/)).toBeNull()
  })

  it('shows the quoted delivery fee once the zone resolves', () => {
    setup()

    render(
      <Harness
        zone={{
          name: deliveryAddressFieldsMock.zoneName,
          fee: deliveryAddressFieldsMock.zoneFee,
        }}
      />
    )

    expect(screen.getByText(/Taxa de entrega/)).toBeInTheDocument()
  })

  it('shows free delivery instead of the fee when the campaign covers the address', () => {
    setup()

    render(
      <Harness
        zone={{
          name: deliveryAddressFieldsMock.zoneName,
          fee: deliveryAddressFieldsMock.zoneFee,
        }}
        deliveryDiscount={deliveryAddressFieldsMock.zoneFee}
      />
    )

    expect(screen.getByText('Frete grátis')).toBeInTheDocument()
    expect(screen.queryByText(/Taxa de entrega/)).toBeNull()
  })

  it('keeps the address form context and offers quote retry after a failure', async () => {
    setup()
    const onRetryQuote = vi.fn()
    render(<Harness quoteError onRetryQuote={onRetryQuote} />)

    expect(
      screen.getByText('Não foi possível calcular a taxa de entrega.')
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Endereço')).toBeInTheDocument()

    await userEvent.click(
      screen.getByRole('button', { name: 'Tentar novamente' })
    )
    expect(onRetryQuote).toHaveBeenCalledOnce()
  })

  it('opens the confirmation screen once street and number are filled', async () => {
    // Arrange: no suggestions yet, waiting for the guest to fill both fields.
    setup()
    render(<Harness />)

    // Act: type the street and number, then blur to trigger the lookup —
    // the exact behavior of the counter's DeliveryRecipientFields.
    fireEvent.change(screen.getByLabelText('Endereço'), {
      target: { value: 'Rua das Flores' },
    })
    fireEvent.blur(screen.getByLabelText('Endereço'))
    fireEvent.change(screen.getByLabelText('Número'), {
      target: { value: '123' },
    })
    fireEvent.blur(screen.getByLabelText('Número'))

    // Assert: the field view is replaced by the confirmation screen.
    await waitFor(() =>
      expect(screen.getByText('Confirme o endereço')).toBeInTheDocument()
    )
    expect(screen.queryByLabelText('Bairro')).toBeNull()
  })

  it('shows a skeleton while searching and the predictions once they arrive', async () => {
    setup({ isSearching: true })
    const { rerender } = render(<Harness />)

    fireEvent.change(screen.getByLabelText('Endereço'), {
      target: { value: 'Rua das Flores' },
    })
    fireEvent.change(screen.getByLabelText('Número'), {
      target: { value: '123' },
    })
    fireEvent.blur(screen.getByLabelText('Número'))

    await waitFor(() =>
      expect(screen.getByText('Confirme o endereço')).toBeInTheDocument()
    )
    expect(screen.getByText(/Procurando/)).toBeInTheDocument()

    // Act: the search resolves with one prediction.
    setup({ suggestions: [addressPredictionMock], isSearching: false })
    rerender(<Harness />)

    // Assert: the prediction now shows in place of the skeleton.
    expect(screen.getByText(addressPredictionMock.mainText)).toBeInTheDocument()
  })

  it('goes straight to the pin when the search finds a single place', async () => {
    const resolveSelectedAddress = vi
      .fn()
      .mockResolvedValue(addressSearchResultMock)
    setup({
      suggestions: [addressPredictionMock],
      resolveSelectedAddress,
    })
    render(<Harness />)

    fireEvent.change(screen.getByLabelText('Endereço'), {
      target: { value: 'Rua das Flores' },
    })
    fireEvent.change(screen.getByLabelText('Número'), {
      target: { value: '123' },
    })
    fireEvent.blur(screen.getByLabelText('Número'))

    // Assert: no list to pick from; the place resolves on its own.
    await waitFor(() =>
      expect(resolveSelectedAddress).toHaveBeenCalledWith('place-1')
    )
    fireEvent.click(
      await screen.findByRole('button', { name: 'Confirmar endereço' })
    )

    await waitFor(() =>
      expect(screen.getByLabelText('CEP')).toHaveValue(
        addressSearchResultMock.zipCode
      )
    )
  })

  it('lists the places only when the search is ambiguous', async () => {
    const resolveSelectedAddress = vi.fn()
    setup({
      suggestions: [
        addressPredictionMock,
        {
          ...addressPredictionMock,
          placeId: 'place-2',
          mainText: 'Rua das Flores, 123 B',
        },
      ],
      resolveSelectedAddress,
    })
    render(<Harness />)

    fireEvent.change(screen.getByLabelText('Endereço'), {
      target: { value: 'Rua das Flores' },
    })
    fireEvent.change(screen.getByLabelText('Número'), {
      target: { value: '123' },
    })
    fireEvent.blur(screen.getByLabelText('Número'))

    expect(await screen.findByText('Rua das Flores, 123 B')).toBeInTheDocument()
    expect(resolveSelectedAddress).not.toHaveBeenCalled()
  })

  it('shows an error and returns to the fields when the store does not deliver there', async () => {
    const resolveSelectedAddress = vi.fn().mockRejectedValue(new Error('nope'))
    setup({
      suggestions: [addressPredictionMock],
      resolveSelectedAddress,
    })
    render(<Harness />)

    fireEvent.change(screen.getByLabelText('Endereço'), {
      target: { value: 'Rua das Flores' },
    })
    fireEvent.change(screen.getByLabelText('Número'), {
      target: { value: '123' },
    })
    fireEvent.blur(screen.getByLabelText('Número'))
    await waitFor(() =>
      expect(
        screen.getByText(addressPredictionMock.mainText)
      ).toBeInTheDocument()
    )

    fireEvent.click(screen.getByText(addressPredictionMock.mainText))

    await waitFor(() =>
      expect(
        screen.getByText('A loja não entrega nesse endereço.')
      ).toBeInTheDocument()
    )
  })

  it('does not leave guest address rules blocking a signed-in checkout', async () => {
    setup()
    let form: UseFormReturn<CheckoutFormValues> | undefined
    render(
      <MemoryRouter>
        <Harness
          isAuthenticated
          onForm={(current) => {
            form = current
          }}
        />
      </MemoryRouter>
    )

    expect(screen.queryByLabelText('Bairro')).toBeNull()
    expect(await form?.trigger('guestNeighborhood')).toBe(true)
  })

  it('sends a signed-in customer with no saved address to register one', () => {
    setup()
    render(
      <MemoryRouter initialEntries={['/burgao-centro/checkout']}>
        <Routes>
          <Route path=":slug/checkout" element={<Harness isAuthenticated />} />
        </Routes>
      </MemoryRouter>
    )

    expect(screen.queryByRole('radiogroup')).toBeNull()
    expect(
      screen.getByRole('link', { name: 'Cadastrar endereço' })
    ).toHaveAttribute('href', '/burgao-centro/conta/enderecos')
  })

  it('lets the guest go back to editing without picking a prediction', async () => {
    setup({ suggestions: [addressPredictionMock] })
    render(<Harness />)

    fireEvent.change(screen.getByLabelText('Endereço'), {
      target: { value: 'Rua das Flores' },
    })
    fireEvent.change(screen.getByLabelText('Número'), {
      target: { value: '123' },
    })
    fireEvent.blur(screen.getByLabelText('Número'))
    await waitFor(() =>
      expect(screen.getByText('Confirme o endereço')).toBeInTheDocument()
    )

    fireEvent.click(screen.getByText('Confirme o endereço'))

    expect(screen.getByLabelText('Endereço')).toBeInTheDocument()
    expect(screen.queryByText('Confirme o endereço')).toBeNull()
  })
})
