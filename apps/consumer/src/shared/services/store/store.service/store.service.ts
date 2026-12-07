import type { Store } from '@custom_types/store/store'
import { api } from '@shared/services/http/http.service'

export const storeService = {
  getBySlug: (slug: string, unitSlug?: string): Promise<Store> =>
    api.get<Store>(
      `units/slug/${slug}${unitSlug ? `?unidade=${encodeURIComponent(unitSlug)}` : ''}`
    ),
}
