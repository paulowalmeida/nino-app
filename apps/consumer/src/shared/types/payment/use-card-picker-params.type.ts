import type { CardChoice } from '@custom_types/payment/card-choice.type'

export type UseCardPickerParams = {
  unitId: string
  /* WHY: só no checkout o convidado pode guardar o cartão criando a conta. */
  offersSaveToGuest: boolean
  onConfirm: (cardChoice: CardChoice) => void
}
