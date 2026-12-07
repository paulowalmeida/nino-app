import type { FormEvent } from 'react'
import { useForm, useWatch } from 'react-hook-form'

import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { CpfInput } from '@nino/ds/components/CpfInput'
import { FormField } from '@nino/ds/components/FormField'
import { Heading } from '@nino/ds/components/Heading'
import { Icon } from '@nino/ds/components/Icon'
import { Input } from '@nino/ds/components/Input'
import { MaskedInput } from '@nino/ds/components/MaskedInput'
import { Text } from '@nino/ds/components/Text'
import { onlyDigits } from '@nino/ds/masks'
import { mergeClasses } from '@nino/ds/mergeClasses'
import { isValidCpf } from '@nino/ds/validators'
import type { NewCardFormValues } from '@custom_types/payment/new-card-form-values.type'
import { CardBrandMark } from '@shared/components/CardBrandMark/CardBrandMark'
import type { CardPicker } from '@custom_types/payment/card-picker.type'
import {
  detectCardBrand,
  isCardExpiryValid,
  maskCardExpiry,
  maskCardNumber,
} from '@utils/card-number/card-number'

import styles from './NewCardForm.module.css'
import motion from '@styles/motion.module.css'

type NewCardFormProps = {
  picker: CardPicker
  onCancel?: () => void
}

const maskCcv = (value: string) => onlyDigits(value).slice(0, 4)

export const NewCardForm = ({ picker, onCancel }: NewCardFormProps) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<NewCardFormValues>({
    defaultValues: {
      number: '',
      expiry: '',
      ccv: '',
      ...picker.formDefaults,
    },
  })
  const cardBrand = detectCardBrand(
    useWatch({ control, name: 'number' }) ?? ''
  )
  const goBack = picker.backToList ?? onCancel
  /* WHY: a gaveta é portal dentro do formulário do checkout; sem parar o
   * evento, o envio do cartão também enviaria o checkout e desmontaria a
   * gaveta aberta, deixando a página travada. */
  const submitCard = (event: FormEvent<HTMLElement>) => {
    event.stopPropagation()
    void handleSubmit(picker.addCard)(event)
  }

  return (
    <Box
      as="form"
      onSubmit={submitCard}
      aria-busy={picker.isSavingCard}
      className={mergeClasses(styles.newCardForm, motion.unroll)}
    >
      <Box direction="row" className={styles.formHeader}>
        {goBack && (
          <Button
            variant="ghost"
            size="sm"
            onClick={goBack}
            aria-label="Voltar para os cartões"
            className={styles.backAction}
          >
            <Icon name="arrow-left" size="sm" aria-hidden />
          </Button>
        )}
        <Heading level={2} size="sm" className={styles.title}>
          Novo cartão de crédito
        </Heading>
      </Box>

      <FormField label="Número do cartão" error={errors.number?.message}>
        <Box className={styles.numberField}>
          <MaskedInput
            mask={maskCardNumber}
            autoComplete="cc-number"
            inputMode="numeric"
            placeholder="0000 0000 0000 0000"
            error={!!errors.number}
            className={styles.numberInput}
            {...register('number', {
              validate: (value) =>
                onlyDigits(value ?? '').length >= 13 ||
                'Confira o número do cartão',
            })}
          />
          <CardBrandMark
            key={cardBrand ?? 'none'}
            brand={cardBrand}
            size="sm"
            className={mergeClasses(styles.brandMark, motion.pop)}
          />
        </Box>
      </FormField>

      <Box direction="row" className={styles.pair}>
        <FormField label="Validade" error={errors.expiry?.message}>
          <MaskedInput
            mask={maskCardExpiry}
            autoComplete="cc-exp"
            inputMode="numeric"
            placeholder="MM/AA"
            error={!!errors.expiry}
            {...register('expiry', {
              validate: (value) =>
                isCardExpiryValid(value ?? '') || 'Validade inválida',
            })}
          />
        </FormField>
        <FormField
          label="CVV"
          helperText="3 ou 4 dígitos no verso"
          error={errors.ccv?.message}
        >
          <MaskedInput
            mask={maskCcv}
            autoComplete="cc-csc"
            inputMode="numeric"
            placeholder="000"
            error={!!errors.ccv}
            {...register('ccv', {
              validate: (value) =>
                onlyDigits(value ?? '').length >= 3 || 'Informe o código',
            })}
          />
        </FormField>
      </Box>

      <FormField
        label="Nome impresso no cartão"
        error={errors.holderName?.message}
      >
        <Input
          autoComplete="cc-name"
          autoCapitalize="characters"
          error={!!errors.holderName}
          className={styles.holderName}
          {...register('holderName', {
            validate: (value) =>
              value.trim().length >= 3 || 'Informe o nome como está no cartão',
          })}
        />
      </FormField>

      <FormField label="CPF do titular" error={errors.holderCpf?.message}>
        <CpfInput
          error={!!errors.holderCpf}
          {...register('holderCpf', {
            validate: (value) => isValidCpf(value) || 'CPF inválido',
          })}
        />
      </FormField>

      {picker.saveCardError && (
        <Text as="p" size="sm" role="alert" className={styles.saveError}>
          {picker.saveCardError}
        </Text>
      )}

      <Box className={styles.submitBar}>
        <Button
          type="submit"
          size="lg"
          loading={picker.isSavingCard}
          loadingIndicator="dots"
          className={mergeClasses(styles.submitAction, motion.press)}
        >
          {picker.isSignedIn ? 'Salvar cartão' : 'Continuar'}
        </Button>
        <Text as="p" size="xs" className={styles.secureNote}>
          <Icon name="lock" size="sm" aria-hidden />O número do cartão vai
          direto ao processador. A loja não o vê.
        </Text>
      </Box>
    </Box>
  )
}
