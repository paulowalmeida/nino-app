import type {
  AddressPrediction,
  AddressSearchResult,
} from '@nino/lib/types/address/address-lookup'
import { api } from '@shared/services/http/http.service'

export const UnitAddressSearchService = {
  search: (
    unitId: string | null,
    street: string,
    state: string,
    sessionToken: string,
    city?: string
  ): Promise<AddressPrediction[]> =>
    api.getAll<AddressPrediction[]>(
      unitId ? 'addresses/unit/search' : 'addresses/register/search',
      unitId
        ? {
            unitId,
            street,
            state,
            sessionToken,
            ...(city ? { city } : {}),
          }
        : { street, sessionToken }
    ),

  details: (
    unitId: string | null,
    placeId: string,
    sessionToken: string
  ): Promise<AddressSearchResult> =>
    api.getAll<AddressSearchResult>(
      unitId
        ? `addresses/unit/${placeId}/details`
        : `addresses/register/${placeId}/details`,
      {
        ...(unitId ? { unitId } : {}),
        sessionToken,
      }
    ),
}
