import { Link, useParams } from 'react-router'
import { Controller, useWatch } from 'react-hook-form'

import { FormField } from '@nino/ds/components/FormField'
import { Box } from '@nino/ds/components/Box'
import { Icon } from '@nino/ds/components/Icon'
import { Input } from '@nino/ds/components/Input'
import { PhoneInput } from '@nino/ds/components/PhoneInput'
import { Heading } from '@nino/ds/components/Heading'
import { Text } from '@nino/ds/components/Text'
import { useCheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import type { CheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import { isCompletePhone } from '@utils/phone'
import { buildSignInHref } from '@shared/utils/sign-in-href/sign-in-href'

import styles from './GuestContactFields.module.css'

export const GuestContactFields = ({
  checkout,
}: {
  checkout?: CheckoutFacade
}) => {
  const { slug } = useParams()
  const { register, errors, control, consumer } = useCheckoutFacade(checkout)
  /* WHY: só trava o que a conta confirmou. Conta de e-mail sem telefone
     ainda digita o contato do pedido aqui. */
  const isSignedIn = consumer !== null
  const hasAccountPhone = Boolean(consumer?.phone)
  const hasAccountName = Boolean(consumer?.name)
  const name = useWatch({ control, name: 'guestName' }) ?? ''
  const base = slug ? `/${slug}` : ''
  const signInHref = buildSignInHref(`${base}/checkout`)

  return (
    <Box className={styles.block}>
      <Heading level={2} size="md" className={styles.blockLabel}>
        Seus dados
      </Heading>

      <FormField
        label="Nome"
        error={errors.guestName?.message}
        helperText={hasAccountName ? 'Vem da sua conta' : undefined}
      >
        <Input
          aria-label="Nome"
          autoComplete="name"
          error={!!errors.guestName}
          readOnly={hasAccountName}
          {...register('guestName', { required: 'Informe seu nome' })}
        />
      </FormField>

      <FormField
        label="Telefone"
        error={errors.guestPhone?.message}
        helperText={
          hasAccountPhone
            ? 'Vem da sua conta'
            : isSignedIn
              ? 'Vai só neste pedido, para a loja falar com você'
              : 'Também usamos para avisar sobre o pedido'
        }
      >
        {/* WHY: controlado pelo form. Com `register`, autofill ou a
            restauração do navegador (volta do Google) enchiam o campo sem
            avisar o form, que seguia achando o telefone vazio. */}
        <Controller
          control={control}
          name="guestPhone"
          rules={{
            required: 'Informe seu telefone',
            validate: (value) =>
              isCompletePhone(value ?? '') || 'Telefone incompleto',
          }}
          render={({ field }) => (
            <PhoneInput
              aria-label="Telefone"
              autoComplete="tel"
              error={!!errors.guestPhone}
              readOnly={hasAccountPhone}
              name={field.name}
              ref={field.ref}
              value={field.value ?? ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />
      </FormField>

      {!isSignedIn && (
        <Box className={styles.returningCustomer}>
          <Box className={styles.returningCopy}>
            <Text weight="semibold">Salvar ou recuperar seus dados</Text>
            <Text size="sm" color="muted">
              Entre com e-mail ou Google: trazemos seus endereços, ou
              guardamos estes dados para o próximo pedido.
            </Text>
          </Box>
          <Link
            to={signInHref}
            state={{ checkoutName: name }}
            className={styles.returningAction}
          >
            Entrar
            <Icon name="arrow-right" size="sm" />
          </Link>
        </Box>
      )}

    </Box>
  )
}
