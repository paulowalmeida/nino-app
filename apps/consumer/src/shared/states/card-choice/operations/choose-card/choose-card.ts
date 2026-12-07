import type { StoreApi } from 'zustand'

import type { CardChoice } from '@custom_types/payment/card-choice.type'
import type { CardChoiceState } from '@custom_types/payment/card-choice-state.type'

export const chooseCard = (
  set: StoreApi<CardChoiceState>['setState'],
  cardChoice: CardChoice | null
) => set({ cardChoice })
