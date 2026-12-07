import type { SavedCard } from '@custom_types/payment/saved-card.type'

export type SavedCardChoice = {
  kind: 'saved'
  unitId: string
  card: SavedCard
}
