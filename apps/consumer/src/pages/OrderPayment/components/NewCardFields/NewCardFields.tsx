import { CpfInput } from '@nino/ds/components/CpfInput'
import { FormField } from '@nino/ds/components/FormField'
import { Input } from '@nino/ds/components/Input'
import { MaskedInput } from '@nino/ds/components/MaskedInput'
import { Box } from '@nino/ds/components/Box'
import { Text } from '@nino/ds/components/Text'
import { maskZipCode, onlyDigits } from '@nino/ds/masks'
import { mergeClasses } from '@nino/ds/mergeClasses'
import { isValidCpf } from '@nino/ds/validators'
import { useOrderPaymentFacade } from '@pages/order-payment/facades/useOrderPaymentFacade/useOrderPaymentFacade'
import {
  isCardExpiryValid,
  maskCardExpiry,
  maskCardNumber,
} from '@pages/order-payment/utils/card-number/card-number'

import styles from './NewCardFields.module.css'
import motion from '@styles/motion.module.css'

const maskCcv = (value: string) => onlyDigits(value).slice(0, 4)

export const NewCardFields = () => {
  const { cardForm, cardBrand, needsHolderEmail } = useOrderPaymentFacade()
  const {
    register,
    formState: { errors },
  } = cardForm

  return (
    <Box className={mergeClasses(styles.newCardFields, motion.unroll)}>
      <FormField label="Número do cartão" error={errors.number?.message}>
        <Box className={styles.numberField}>
          <MaskedInput
            mask={maskCardNumber}
            autoComplete="cc-number"
            placeholder="0000 0000 0000 0000"
            error={!!errors.number}
            className={styles.numberInput}
            {...register('number', {
              validate: (value) =>
                onlyDigits(value).length >= 13 || 'Confira o número do cartão',
            })}
          />
          {cardBrand && (
            <Text
              as="span"
              size="xs"
              key={cardBrand}
              className={mergeClasses(styles.brandTag, motion.pop)}
            >
              {cardBrand}
            </Text>
          )}
        </Box>
      </FormField>

      <Box direction="row" className={styles.pair}>
        <FormField label="Validade" error={errors.expiry?.message}>
          <MaskedInput
            mask={maskCardExpiry}
            autoComplete="cc-exp"
            placeholder="MM/AA"
            error={!!errors.expiry}
            {...register('expiry', {
              validate: (value) =>
                isCardExpiryValid(value) || 'Validade inválida',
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
            placeholder="000"
            error={!!errors.ccv}
            {...register('ccv', {
              validate: (value) =>
                onlyDigits(value).length >= 3 || 'Informe o código',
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

      <Box direction="row" className={styles.pair}>
        <FormField
          label="CEP da fatura"
          error={errors.postalCode?.message}
          className={styles.zipCode}
        >
          <MaskedInput
            mask={maskZipCode}
            autoComplete="postal-code"
            error={!!errors.postalCode}
            {...register('postalCode', {
              validate: (value) =>
                onlyDigits(value).length === 8 || 'CEP inválido',
            })}
          />
        </FormField>
        <FormField label="Número" error={errors.addressNumber?.message}>
          <Input
            inputMode="numeric"
            error={!!errors.addressNumber}
            {...register('addressNumber', {
              validate: (value) => value.trim().length > 0 || 'Informe',
            })}
          />
        </FormField>
      </Box>

      {needsHolderEmail && (
        <FormField
          label="E-mail"
          helperText="O comprovante do cartão chega nele"
          error={errors.holderEmail?.message}
        >
          <Input
            inputMode="email"
            autoComplete="email"
            error={!!errors.holderEmail}
            {...register('holderEmail', {
              validate: (value) =>
                /^\S+@\S+\.\S+$/.test(value.trim()) || 'E-mail inválido',
            })}
          />
        </FormField>
      )}
    </Box>
  )
}
