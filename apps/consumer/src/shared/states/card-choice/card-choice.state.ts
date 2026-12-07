import { create } from 'zustand'

import type { CardChoiceState } from '@custom_types/payment/card-choice-state.type'
import { chooseCard } from '@shared/states/card-choice/operations/choose-card/choose-card'

/* WHY: o cartão é escolhido no checkout e cobrado na tela de pagamento. */
export const useCardChoiceStore = create<CardChoiceState>((set) => ({
  cardChoice: null,
  chooseCard: (cardChoice) => chooseCard(set, cardChoice),
  forgetCard: () => chooseCard(set, null),
}))
