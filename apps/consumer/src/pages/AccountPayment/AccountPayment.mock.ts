import type { SavedCard } from '@custom_types/payment/saved-card.type'

export const savedCardsMock: SavedCard[] = [
  {
    id: 'card-1',
    brand: 'VISA',
    last4: '4444',
    holderName: 'ANA SOUZA',
    expiryMonth: '12',
    expiryYear: '2030',
  },
]
