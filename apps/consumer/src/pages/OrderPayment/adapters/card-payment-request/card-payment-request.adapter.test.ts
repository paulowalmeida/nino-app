import { describe, expect, it } from 'vitest'

import { cardPaymentRequest } from './card-payment-request.adapter'
import { newCardFormValuesMock } from './card-payment-request.mock'

describe('cardPaymentRequest', () => {
  it('sends a new card with digits only', () => {
    expect(cardPaymentRequest(newCardFormValuesMock, true)).toEqual({
      newCard: {
        holderName: 'ANA SOUZA',
        number: '4444444444444444',
        expiryMonth: '12',
        expiryYear: '2030',
        ccv: '123',
        holderCpf: '52998224725',
        postalCode: '66000000',
        addressNumber: '10',
      },
      holderEmail: undefined,
      saveCard: true,
    })
  })

  it('never asks a guest checkout to save the card', () => {
    expect(cardPaymentRequest(newCardFormValuesMock, false).saveCard).toBe(
      false
    )
  })

  it('sends only the id of a saved card', () => {
    expect(
      cardPaymentRequest(
        { ...newCardFormValuesMock, cardChoice: 'card-1' },
        true
      )
    ).toEqual({ savedCardId: 'card-1' })
  })
})
