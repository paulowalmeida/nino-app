import type { SavedCardChoice } from '@custom_types/payment/saved-card-choice.type'
import type { TypedCardChoice } from '@custom_types/payment/typed-card-choice.type'
import type { SavedCard } from '@custom_types/payment/saved-card.type'

export const savedCardMock: SavedCard = {
  id: 'card-1',
  brand: 'VISA',
  last4: '2220',
  holderName: 'ANA SOUZA',
  expiryMonth: '12',
  expiryYear: '2030',
}

export const savedCardChoiceMock: SavedCardChoice = {
  kind: 'saved',
  unitId: 'unit-1',
  card: savedCardMock,
}

export const typedCardChoiceMock: TypedCardChoice = {
  kind: 'typed',
  unitId: 'unit-1',
  card: {
    holderName: 'ANA SOUZA',
    number: '5468020534151354',
    expiryMonth: '05',
    expiryYear: '2027',
    ccv: '414',
    holderCpf: '52998224725',
  },
  brand: 'MASTERCARD',
  saveAfterSignIn: false,
}
