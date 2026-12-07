import type { NewCard } from '@custom_types/payment/new-card.type'

export type SaveMyCardRequest = {
  unitId: string
  card: NewCard
}
