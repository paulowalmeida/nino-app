import { useId } from 'react'
import { Controller } from 'react-hook-form'

import { FormField } from '@nino/ds/components/FormField'
import { Box } from '@nino/ds/components/Box'
import { CpfInput } from '@nino/ds/components/CpfInput'
import { Input } from '@nino/ds/components/Input'
import { RadioGroup } from '@nino/ds/components/RadioGroup'
import { Heading } from '@nino/ds/components/Heading'
import { Text } from '@nino/ds/components/Text'
import { isValidCpf } from '@nino/ds/validators'
import type { PaymentMethod } from '@custom_types/order/payment-method'
import { useCheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import type { CheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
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
    isAuthenticated,
  } = useCheckoutFacade(checkout)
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

  const toRadioOptions = (methods: PaymentMethod[]) =>
    methods.map((method) => {
      const option = PAYMENT_METHOD_OPTION[method]
      return {
        value: method,
        label: option.title,
        description: isDelivery ? option.deliveryHint : option.pickupHint,
        icon: option.icon,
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
        render={({ field }) => (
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
                  onValueChange={field.onChange}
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
                  onValueChange={field.onChange}
                  options={toRadioOptions(inPersonMethods)}
                />
              </Box>
            )}
          </Box>
        )}
      />

      {/* WHY: a cobrança Pix nasce no Asaas em nome do pagador. Conta logada
          usa o CPF do perfil; o visitante informa aqui. */}
      {paymentMethod === 'PIX_ONLINE' && !isAuthenticated && (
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
