import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'

import type { CardChoice } from '@custom_types/payment/card-choice.type'
import type { TypedCardChoice } from '@custom_types/payment/typed-card-choice.type'
import type { CardPickerView } from '@custom_types/payment/card-picker-view.type'
import type { NewCardFormValues } from '@custom_types/payment/new-card-form-values.type'
import type { UseCardPickerParams } from '@custom_types/payment/use-card-picker-params.type'
import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'
import { useMySavedCards } from '@shared/hooks/useMySavedCards/useMySavedCards'
import { useSaveMyCard } from '@shared/hooks/useSaveMyCard/useSaveMyCard'
import { useCardChoiceStore } from '@shared/states/card-choice/card-choice.state'
import { detectCardBrand } from '@utils/card-number/card-number'
import {
  cardChoiceId,
  cardChoicesForUnit,
  storedChoiceForUnit,
} from '@utils/card-choices/card-choices'
import { newCardRequest } from '@utils/new-card-request/new-card-request'
import { buildSignInHref } from '@utils/sign-in-href/sign-in-href'

/* WHY: como nos apps de delivery, a lista de cartões é a tela; cartão novo
 * é um passo dela. Logado, o cartão é guardado na loja ao cadastrar;
 * convidado usa o cartão só neste pedido, ou cria a conta para guardar. */
export const useCardPicker = ({
  unitId,
  offersSaveToGuest,
  onConfirm,
}: UseCardPickerParams) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { consumer } = useConsumerSession()
  const isSignedIn = consumer !== null
  const savedCards = useMySavedCards(unitId, isSignedIn)
  const storedChoice = useCardChoiceStore((state) => state.cardChoice)
  const chooseCard = useCardChoiceStore((state) => state.chooseCard)
  const saveMyCard = useSaveMyCard()
  const [requestedView, setView] = useState<CardPickerView | null>(null)
  const [pickedId, setPickedId] = useState<string | null>(null)
  const [typedCard, setTypedCard] = useState<TypedCardChoice | null>(null)

  const choices = cardChoicesForUnit(unitId, savedCards.data, storedChoice)
  const storedForUnit = storedChoiceForUnit(unitId, storedChoice)
  const selectedId =
    pickedId ??
    (storedForUnit ? cardChoiceId(storedForUnit) : null) ??
    (choices[0] ? cardChoiceId(choices[0]) : null)
  const selected =
    choices.find((choice) => cardChoiceId(choice) === selectedId) ?? null

  const finish = (cardChoice: CardChoice) => {
    chooseCard(cardChoice)
    onConfirm(cardChoice)
  }

  const addCard = (values: NewCardFormValues) => {
    const card = newCardRequest(values)
    if (isSignedIn) {
      saveMyCard.mutate(
        { unitId, card },
        {
          onSuccess: (savedCard) => {
            setPickedId(savedCard.id)
            setView('list')
          },
        }
      )
      return
    }
    const typedChoice: TypedCardChoice = {
      kind: 'typed',
      unitId,
      card,
      brand: detectCardBrand(card.number),
      saveAfterSignIn: false,
    }
    if (!offersSaveToGuest) return finish(typedChoice)
    setTypedCard(typedChoice)
    setView('save-prompt')
  }

  const answerSaveCard = (wantsToSave: boolean) => {
    if (!typedCard) return
    finish({ ...typedCard, saveAfterSignIn: wantsToSave })
    setTypedCard(null)
    setView(null)
    if (wantsToSave) {
      void navigate(buildSignInHref(`${location.pathname}${location.search}`))
    }
  }

  return {
    view: requestedView ?? (choices.length > 0 ? 'list' : 'form'),
    isLoading: isSignedIn && savedCards.isPending,
    choices,
    selectedId,
    selectCard: setPickedId,
    confirm: () => (selected ? finish(selected) : undefined),
    startNewCard: () => setView('form'),
    backToList: choices.length > 0 ? () => setView('list') : undefined,
    addCard,
    answerSaveCard,
    isSavingCard: saveMyCard.isPending,
    saveCardError: saveMyCard.error?.message,
    isSignedIn,
    formDefaults: {
      holderName: consumer?.name?.toUpperCase() ?? '',
      holderCpf: consumer?.cpf ?? '',
    },
  }
}
