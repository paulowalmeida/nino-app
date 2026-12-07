import { useMutation, useQueryClient } from '@tanstack/react-query'

import { publishMissingSteps } from '@pages/Overview/utils/publish-missing/publish-missing'
import { detailKey } from '@shared/hooks/unit/useUnitDetail/useUnitDetail'
import { UnitService } from '@shared/services/unit/unit.service'
import type { UnitDetail } from '@shared/types/store/unit-detail'

export const usePublishStore = (unitId: string | null) => {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    meta: { success: 'Sua loja está no ar', silentError: true },
    mutationFn: () => UnitService.publishStore(unitId as string),
    onSuccess: (unit: UnitDetail) =>
      queryClient.setQueryData(detailKey(unitId ?? ''), unit),
  })

  return {
    publish: () => mutation.mutate(),
    isPublishing: mutation.isPending,
    errorMessage: mutation.error?.message ?? null,
    missingSteps: publishMissingSteps(mutation.error),
  }
}
