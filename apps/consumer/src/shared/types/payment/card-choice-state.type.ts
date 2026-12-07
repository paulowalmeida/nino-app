import type { CardChoice } from '@custom_types/payment/card-choice.type'

export type CardChoiceState = {
  cardChoice: CardChoice | null
  chooseCard: (cardChoice: CardChoice) => void
  forgetCard: () => void
}
