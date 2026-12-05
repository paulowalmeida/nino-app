import { useEffect, useRef } from 'react'

import { Alert } from '@nino/ds/components/Alert'
import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { FormField } from '@nino/ds/components/FormField'
import { Heading } from '@nino/ds/components/Heading'
import { Input } from '@nino/ds/components/Input'
import { PhoneInput } from '@nino/ds/components/PhoneInput'
import { Text } from '@nino/ds/components/Text'
import { isCompletePhone } from '@utils/phone'
import { riseDelay } from '@utils/rise-delay'
import { PHONE_OTP_AVAILABLE } from '@constants/otp.constants'
import { useSignInFacade } from '@pages/sign-in/facades/useSignInFacade/useSignInFacade'
import { resolveProfileName } from '@pages/sign-in/utils/resolveProfileName/resolveProfileName'

import styles from './SignInCompleteProfile.module.css'
import motion from '@styles/motion.module.css'

/**
 * A mesma pergunta para os três jeitos de entrar: como te chamar, e — só
 * para quem ainda não tem um telefone confirmado — se quer deixá-lo já
 * registrado. Telefone aqui é sempre pulável: ele vira obrigatório só no
 * checkout, quando existe um pedido para entregar.
 *
 * Quem entrou pelo Google chega com nome, e-mail e foto já verificados: aí
 * a tela deixa de perguntar quem é a pessoa e passa a mostrar o que veio,
 * para ela conferir — a única lacuna real é o telefone.
 *
 * Vindo do checkout, o nome já digitado lá vem sugerido e o telefone não é
 * perguntado: ele segue como contato do pedido.
 */
export const SignInCompleteProfile = ({
  suggestedName = '',
  askPhone = true,
}: {
  suggestedName?: string
  askPhone?: boolean
}) => {
  const {
    consumer,
    name,
    setName,
    phone,
    setPhone,
    finishProfile,
    isFinishingProfile,
    finishProfileFailed,
  } = useSignInFacade()

  const suggested = useRef(false)
  useEffect(() => {
    if (suggested.current) return
    suggested.current = true
    if (!name && suggestedName) setName(suggestedName)
  }, [name, setName, suggestedName])

  const showPhone = PHONE_OTP_AVAILABLE && askPhone && !consumer?.phone
  const knownName = resolveProfileName(consumer?.name ?? '')
  const imported = Boolean(consumer?.photoUrl) || Boolean(knownName)
  const trimmedName = name.trim()
  const normalizedPhone = showPhone ? phone.trim() : ''
  const phoneIsValid = !normalizedPhone || isCompletePhone(normalizedPhone)
  const ready = trimmedName.length >= 2 && phoneIsValid

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!ready) return

    finishProfile(trimmedName, phoneIsValid ? normalizedPhone : '')
  }

  return (
    <Box as="form" onSubmit={handleSubmit}>
      <Heading
        level={1}
        className={`${motion.land} ${styles.signInCompleteProfileTitle}`}
      >
        {imported ? 'Confirme seus dados' : 'Como podemos te chamar?'}
      </Heading>
      <Text
        size="sm"
        className={`${motion.deal} ${styles.signInCompleteProfileSubtitle}`}
        style={riseDelay(120)}
      >
        {imported
          ? 'Trouxemos o que deu do Google. Ajuste se precisar.'
          : 'Só isso e você já pode pedir.'}
      </Text>

      {imported && (
        <Box
          className={`${motion.deal} ${styles.identity}`}
          style={riseDelay(165)}
        >
          {consumer?.photoUrl && (
            <img
              src={consumer.photoUrl}
              alt=""
              className={styles.identityPhoto}
              referrerPolicy="no-referrer"
            />
          )}
          <Box>
            {knownName && (
              <Text className={styles.identityName}>{knownName}</Text>
            )}
            {consumer?.email && (
              <Text className={styles.identityContact}>{consumer.email}</Text>
            )}
          </Box>
        </Box>
      )}

      <Box className={motion.deal} style={riseDelay(210)}>
        <FormField
          label="Nome"
          required
          className={styles.signInCompleteProfileField}
        >
          <Input
            size="lg"
            autoFocus
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </FormField>
      </Box>

      {showPhone && (
        <Box className={motion.deal} style={riseDelay(255)}>
          <FormField
            label="Telefone (opcional agora)"
            className={styles.signInCompleteProfileField}
            helperText="É por ele que a loja confirma o pedido e o entregador te acha."
          >
            <PhoneInput
              size="lg"
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
          </FormField>
        </Box>
      )}

      {finishProfileFailed && (
        <Alert variant="error" className={styles.alert}>
          Não conseguimos salvar agora. Tente de novo em instantes.
        </Alert>
      )}

      <Box className={motion.deal} style={riseDelay(300)}>
        <Button
          type="submit"
          className={`${motion.press} ${styles.cta}`}
          disabled={!ready || isFinishingProfile}
        >
          {isFinishingProfile ? 'Salvando…' : 'Continuar'}
        </Button>
      </Box>
    </Box>
  )
}
