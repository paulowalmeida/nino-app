import type {
  AddressPrediction,
  AddressSearchResult,
} from '@nino/lib/types/address/address-lookup'
import type { MapPoint } from '@shared/types/address/map-point'
import { api } from '@shared/services/http/http.service'

export const storeAddressSearchService = {
  search: (
    unitId: string,
    street: string,
    state: string,
    sessionToken: string
  ): Promise<AddressPrediction[]> =>
    api.getAll<AddressPrediction[]>('addresses/guest/search', {
      unitId,
      street,
      state,
      sessionToken,
    }),

  details: (
    unitId: string,
    placeId: string,
    sessionToken: string
  ): Promise<AddressSearchResult> =>
    api.getAll<AddressSearchResult>(`addresses/guest/${placeId}/details`, {
      unitId,
      sessionToken,
    }),

  reverse: (
    unitId: string,
    { latitude, longitude }: MapPoint
  ): Promise<AddressSearchResult> =>
    api.getAll<AddressSearchResult>('addresses/guest/reverse', {
      unitId,
      latitude,
      longitude,
    }),
}
