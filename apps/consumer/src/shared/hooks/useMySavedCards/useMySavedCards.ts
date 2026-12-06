import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@constants/query-keys'
import type { SavedCard } from '@custom_types/payment/saved-card.type'
import { savedCardService } from '@shared/services/saved-card/saved-card.service/saved-card.service'

export const useMySavedCards = (unitId: string | undefined, enabled: boolean) =>
  useQuery<SavedCard[]>({
    queryKey: queryKeys.mySavedCards.byUnit(unitId ?? ''),
    queryFn: () => savedCardService.listMine(unitId as string),
    enabled: enabled && !!unitId,
  })
