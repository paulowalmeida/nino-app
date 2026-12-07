import { useId, useState } from 'react'
import { Controller } from 'react-hook-form'

import { FormField } from '@nino/ds/components/FormField'
import { Box } from '@nino/ds/components/Box'
import { CpfInput } from '@nino/ds/components/CpfInput'
import { Input } from '@nino/ds/components/Input'
import { Button } from '@nino/ds/components/Button'
import { RadioGroup } from '@nino/ds/components/RadioGroup'
import { Heading } from '@nino/ds/components/Heading'
import { Text } from '@nino/ds/components/Text'
import { isValidCpf } from '@nino/ds/validators'
import type { PaymentMethod } from '@custom_types/order/payment-method'
import { useCheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import type { CheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import { CheckoutCardChoice } from '@pages/checkout/components/CheckoutForm/CheckoutCardChoice/CheckoutCardChoice'
import { CheckoutCardPickerDrawer } from '@pages/checkout/components/CheckoutForm/CheckoutCardPickerDrawer/CheckoutCardPickerDrawer'
import { useCardChoiceStore } from '@shared/states/card-choice/card-choice.state'
import { CardBrandMark } from '@shared/components/CardBrandMark/CardBrandMark'
import {
  cardChoiceBrand,
  cardChoiceLast4,
  storedChoiceForUnit,
} from '@utils/card-choices/card-choices'
import {
  ONLINE_PAYMENT_METHODS,
  PAYMENT_METHOD_OPTION,
  PAYMENT_METHOD_ORDER,
} from '@pages/checkout/constants/paymentMethodOption.constants'

import styles from './PaymentMethodFields.module.css'

export const PaymentMethodFields = ({
  checkout,
}: {
  checkout?: CheckoutFacade
}) => {
  const {
    control,
    register,
    errors,
    paymentMethod,
    paymentOptions,
    isDelivery,
    consumer,
    store,
    form,
  } = useCheckoutFacade(checkout)
  const [isCardPickerOpen, setCardPickerOpen] = useState(false)
  const cardChoice = useCardChoiceStore((state) => state.cardChoice)
  const chosenCard = store ? storedChoiceForUnit(store.id, cardChoice) : null
  const onlineHeadingId = useId()
  const inPersonHeadingId = useId()

  const acceptedMethods = PAYMENT_METHOD_ORDER.filter((method) =>
    paymentOptions.includes(method)
  )
  const onlineMethods = acceptedMethods.filter((method) =>
    ONLINE_PAYMENT_METHODS.includes(method)
  )
  const inPersonMethods = acceptedMethods.filter(
    (method) => !ONLINE_PAYMENT_METHODS.includes(method)
  )

  /* WHY: como nos apps de delivery, o cartão escolhido toma o lugar da
     opção "Cartão de crédito", com a bandeira e o atalho para trocar. */
  const chosenCardOption = chosenCard && {
    label: `Crédito •••• ${cardChoiceLast4(chosenCard)}`,
    description:
      chosenCard.kind === 'typed' && chosenCard.saveAfterSignIn
        ? 'Salvamos assim que você entrar'
        : 'Pague agora, direto no app',
    media: <CardBrandMark brand={cardChoiceBrand(chosenCard)} />,
    action: (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setCardPickerOpen(true)}
      >
        Trocar
      </Button>
    ),
  }

  const toRadioOptions = (methods: PaymentMethod[]) =>
    methods.map((method) => {
      const option = PAYMENT_METHOD_OPTION[method]
      return {
        value: method,
        label: option.title,
        description: isDelivery ? option.deliveryHint : option.pickupHint,
        icon: option.icon,
        ...(method === 'CREDIT_CARD_ONLINE' ? chosenCardOption : null),
      }
    })

  return (
    <Box className={styles.block}>
      <Heading level={2} size="md" className={styles.blockLabel}>
        Pagamento
      </Heading>

      <Controller
        name="paymentMethod"
        control={control}
        render={({ field }) => {
          /* WHY: escolher cartão online sem cartão abre direto a lista. */
          const choosePaymentMethod = (method: string) => {
            field.onChange(method)
            if (method === 'CREDIT_CARD_ONLINE' && !chosenCard) {
              setCardPickerOpen(true)
            }
          }
          return (
          <Box className={styles.groups}>
            {onlineMethods.length > 0 && (
              <Box className={styles.group}>
                <Text id={onlineHeadingId} className={styles.groupLabel}>
                  Pagar agora pelo app
                </Text>
                <RadioGroup
                  variant="list"
                  aria-labelledby={onlineHeadingId}
                  value={field.value}
                  onValueChange={choosePaymentMethod}
                  options={toRadioOptions(onlineMethods)}
                />
              </Box>
            )}

            {inPersonMethods.length > 0 && (
              <Box className={styles.group}>
                <Text id={inPersonHeadingId} className={styles.groupLabel}>
                  {isDelivery ? 'Pagar na entrega' : 'Pagar na retirada'}
                </Text>
                <RadioGroup
                  variant="list"
                  aria-labelledby={inPersonHeadingId}
                  value={field.value}
                  onValueChange={choosePaymentMethod}
                  options={toRadioOptions(inPersonMethods)}
                />
              </Box>
            )}
          </Box>
          )
        }}
      />

      {paymentMethod === 'CREDIT_CARD_ONLINE' && !chosenCard && (
        <CheckoutCardChoice
          onPickerOpenChange={setCardPickerOpen}
          error={errors.paymentMethod?.message}
        />
      )}

      {store && (
        <CheckoutCardPickerDrawer
          unitId={store.id}
          open={isCardPickerOpen}
          onOpenChange={setCardPickerOpen}
          onCardChosen={() => {
            form.setValue('paymentMethod', 'CREDIT_CARD_ONLINE')
            form.clearErrors('paymentMethod')
          }}
        />
      )}

      {/* WHY: a cobrança Pix nasce no Asaas em nome do pagador. Conta com
          CPF no perfil usa esse; sem CPF, a pessoa informa aqui. */}
      {paymentMethod === 'PIX_ONLINE' && !consumer?.cpf && (
        <FormField
          label="CPF"
          error={errors.guestCpf?.message}
          helperText="O Pix sai no seu nome"
        >
          <CpfInput
            aria-label="CPF"
            inputMode="numeric"
            error={!!errors.guestCpf}
            {...register('guestCpf', {
              required: 'Informe seu CPF',
              validate: (value) => isValidCpf(value ?? '') || 'CPF inválido',
            })}
          />
        </FormField>
      )}

      {paymentMethod === 'CASH' && (
        <FormField helperText="Deixe vazio se não precisar de troco">
          <Input
            type="number"
            step="0.01"
            min={0}
            placeholder="Troco para quanto?"
            aria-label="Troco para quanto"
            className={styles.noSpin}
            {...register('changeFor', { valueAsNumber: true })}
          />
        </FormField>
      )}
    </Box>
  )
}
