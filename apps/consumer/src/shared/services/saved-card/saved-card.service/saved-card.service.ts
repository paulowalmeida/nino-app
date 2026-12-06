import type { SavedCard } from '@custom_types/payment/saved-card.type'
import { api } from '@shared/services/http/http.service'

/* WHY: sempre por loja — o token do cartão só vale na subconta dela. */
export const savedCardService = {
  listMine: (unitId: string): Promise<SavedCard[]> =>
    api.get<SavedCard[]>(`my/cards?unitId=${encodeURIComponent(unitId)}`),
  removeMine: (id: string): Promise<void> => api.remove<void>(`my/cards/${id}`),
}
