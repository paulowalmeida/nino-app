import { useMutation, useQueryClient } from '@tanstack/react-query'

import { queryKeys } from '@constants/query-keys'
import { savedCardService } from '@shared/services/saved-card/saved-card.service/saved-card.service'

export const useRemoveSavedCard = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => savedCardService.removeMine(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.mySavedCards.all }),
  })
}
