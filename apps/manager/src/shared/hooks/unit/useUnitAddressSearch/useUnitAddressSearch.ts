import { useEffect, useState } from 'react'

import { useMutation, useQuery } from '@tanstack/react-query'

import { UnitAddressSearchService } from '@shared/services/unit/unit-address-search.service/unit-address-search.service'

const SEARCH_DEBOUNCE_MS = 500

export const useUnitAddressSearch = (
  unitId: string | null,
  street: string,
  number: string,
  state: string,
  city: string,
  searchRequested: boolean
) => {
  const normalizedStreet = street.trim()
  const normalizedNumber = number.trim()
  const normalizedState = state.trim().toUpperCase()
  const normalizedCity = city.trim()
  const normalizedSearch =
    normalizedStreet && normalizedNumber
      ? `${normalizedStreet}, ${normalizedNumber}`
      : ''
  const isRegistration = unitId === null
  const [debouncedStreet, setDebouncedStreet] = useState('')
  const [sessionToken, setSessionToken] = useState(() => crypto.randomUUID())

  useEffect(() => {
    const timer = window.setTimeout(
      () => setDebouncedStreet(searchRequested ? normalizedSearch : ''),
      SEARCH_DEBOUNCE_MS
    )
    return () => window.clearTimeout(timer)
  }, [normalizedSearch, searchRequested])

  const query = useQuery({
    queryKey: [
      'units',
      'address-search',
      unitId,
      debouncedStreet,
      normalizedState,
      normalizedCity,
      sessionToken,
    ],
    queryFn: () =>
      UnitAddressSearchService.search(
        unitId,
        debouncedStreet,
        normalizedState,
        sessionToken,
        normalizedCity
      ),
    enabled:
      searchRequested &&
      debouncedStreet.length >= 3 &&
      (isRegistration ||
        (normalizedState.length === 2 && normalizedCity.length > 0)),
    staleTime: 60_000,
    retry: false,
  })

  const detailsMutation = useMutation({
    mutationFn: (placeId: string) =>
      UnitAddressSearchService.details(unitId, placeId, sessionToken),
    onSettled: () => setSessionToken(crypto.randomUUID()),
  })

  const isWaitingForDebounce =
    normalizedSearch.length >= 3 &&
    searchRequested &&
    (isRegistration ||
      (normalizedState.length === 2 && normalizedCity.length > 0)) &&
    normalizedSearch !== debouncedStreet

  return {
    suggestions: query.data ?? [],
    isSearching: isWaitingForDebounce || query.isFetching,
    resolveSelectedAddress: detailsMutation.mutateAsync,
    isResolvingSelectedAddress: detailsMutation.isPending,
  }
}
