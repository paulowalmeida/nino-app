import { useMutation, useQueryClient } from '@tanstack/react-query'

import { queryKeys } from '@constants/query-keys'
import type { SaveMyCardRequest } from '@custom_types/payment/save-my-card-request.type'
import { savedCardService } from '@shared/services/saved-card/saved-card.service/saved-card.service'

export const useSaveMyCard = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: SaveMyCardRequest) =>
      savedCardService.saveMine(request),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.mySavedCards.all }),
  })
}
