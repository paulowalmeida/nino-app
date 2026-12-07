import type { NewCard } from '@custom_types/payment/new-card.type'

/* WHY: o cartão digitado vive só na memória da aba, nunca em storage. */
export type TypedCardChoice = {
  kind: 'typed'
  unitId: string
  card: NewCard
  brand: string | null
  saveAfterSignIn: boolean
}
