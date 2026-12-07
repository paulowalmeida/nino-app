import { useParams } from 'react-router'

import { useQuery } from '@tanstack/react-query'

import { queryKeys } from '@constants/query-keys'
import type { Store } from '@custom_types/store/store'
import { resolveUnitKey } from '@shared/lib/resolve-slug/resolve-slug'
import { storeService } from '@shared/services/store/store.service'

export const useStore = (slug: string | undefined) => {
  const unitSlug = resolveUnitKey(useParams())
  const query = useQuery<Store>({
    queryKey: queryKeys.store.bySlug(slug ?? '', unitSlug),
    queryFn: () => storeService.getBySlug(slug as string, unitSlug),
    enabled: !!slug,
    staleTime: 0,
    refetchOnWindowFocus: true,
  })

  return { ...query, store: query.data }
}
