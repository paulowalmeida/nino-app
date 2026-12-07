import { fireEvent, render, renderHook, screen } from '@testing-library/react'
import { waitFor } from '@testing-library/react'
import type { UseFormReturn } from 'react-hook-form'
import { useForm } from 'react-hook-form'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useUnitAddressSearch } from '@shared/hooks/unit/useUnitAddressSearch/useUnitAddressSearch'
import type { FirstStoreFormValues } from '@shared/types/store/first-store-form-values'

import { StoreFormAddressFields } from './StoreFormAddressFields'
import {
  pickedStoreAddressMock,
  storeAddressSuggestionMock,
  typedStoreAddressMock,
} from './StoreFormAddressFields.mock'

vi.mock('@shared/hooks/unit/useUnitAddressSearch/useUnitAddressSearch', () => ({
  useUnitAddressSearch: vi.fn(),
}))

const renderFields = (form: UseFormReturn<FirstStoreFormValues>) =>
  render(
    <StoreFormAddressFields
      register={form.register}
      errors={{}}
      control={form.control}
      setValue={form.setValue}
    />
  )

describe(StoreFormAddressFields.name, () => {
  const resolveSelectedAddress = vi.fn()

  beforeEach(() => {
    resolveSelectedAddress.mockResolvedValue(pickedStoreAddressMock)
    vi.mocked(useUnitAddressSearch).mockReturnValue({
      suggestions: [storeAddressSuggestionMock],
      isSearching: false,
      resolveSelectedAddress,
      isResolvingSelectedAddress: false,
    })
  })

  it('asks only street and number before searching', () => {
    const { result } = renderHook(() => useForm<FirstStoreFormValues>())
    renderFields(result.current)

    expect(screen.getByPlaceholderText('Rua das Flores')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('123')).toBeInTheDocument()
    expect(screen.queryByPlaceholderText('Belém')).toBeNull()
  })

  it('fills the form only after the place is confirmed', async () => {
    const { result } = renderHook(() =>
      useForm<FirstStoreFormValues>({ defaultValues: typedStoreAddressMock })
    )
    renderFields(result.current)

    fireEvent.blur(screen.getByPlaceholderText('123'))
    fireEvent.click(screen.getByText(storeAddressSuggestionMock.mainText))

    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: 'Confirmar endereço' })
      ).toBeInTheDocument()
    )
    expect(result.current.getValues('zipCode')).toBeUndefined()
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar endereço' }))

    await waitFor(() =>
      expect(result.current.getValues('zipCode')).toBe(
        pickedStoreAddressMock.zipCode
      )
    )
    expect(resolveSelectedAddress).toHaveBeenCalledWith('place-1')
    expect(result.current.getValues('neighborhood')).toBe('Centro')
  })
})
