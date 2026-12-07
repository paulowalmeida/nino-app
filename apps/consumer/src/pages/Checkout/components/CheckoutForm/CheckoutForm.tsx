import { useState } from 'react'
import { useWatch } from 'react-hook-form'
import type { FieldPath } from 'react-hook-form'

import type { CheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import { useCheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import { Box } from '@nino/ds/components/Box'
import { Heading } from '@nino/ds/components/Heading'
import { Stepper } from '@nino/ds/components/Stepper'
import { Text } from '@nino/ds/components/Text'
import { FormBuilder } from '@nino/forms/FormBuilder'
import type { CheckoutFormValues } from '@pages/checkout/types/checkout/CheckoutFormValues.type'
import { PAYMENT_METHOD_LABEL } from '@pages/checkout/constants/paymentMethodLabel.constants'
import { isCompletePhone } from '@utils/phone'

import { ChannelFields } from './ChannelFields/ChannelFields'
import { CheckoutAlerts } from './CheckoutAlerts/CheckoutAlerts'
import { CheckoutCoupon } from './CheckoutCoupon/CheckoutCoupon'
import { CheckoutFooter } from './CheckoutFooter/CheckoutFooter'
import { CheckoutHeader } from './CheckoutHeader/CheckoutHeader'
import { CheckoutReceipt } from './CheckoutReceipt/CheckoutReceipt'
import { DeliveryAddressFields } from './DeliveryAddressFields/DeliveryAddressFields'
import { GuestContactFields } from './GuestContactFields/GuestContactFields'
import { PaymentMethodFields } from './PaymentMethodFields/PaymentMethodFields'
import { ReviewChosenCard } from './ReviewChosenCard/ReviewChosenCard'

import motion from '@styles/motion.module.css'

import styles from './CheckoutForm.module.css'

const CHECKOUT_STEPS = [
  { title: 'Contato' },
  { title: 'Recebimento' },
  { title: 'Pagamento' },
  { title: 'Revisão' },
]

type CheckoutFormProps = {
  backHref: string
  storeName: string
  storeLogoUrl?: string | null
  isStoreOpen: boolean
  checkout?: CheckoutFacade
}

export const CheckoutForm = ({
  backHref,
  storeName,
  storeLogoUrl,
  isStoreOpen,
  checkout,
}: CheckoutFormProps) => {
  const facade = useCheckoutFacade(checkout)
  const {
    form,
    onSubmit,
    isDelivery,
    submitFailed,
    submitErrorMessage,
    isBelowMinimum,
    minimumOrderAmount,
    promotionEndedFee,
  } = facade
  const [step, setStep] = useState(0)
  const [furthestStep, setFurthestStep] = useState(0)
  const isLastStep = step === CHECKOUT_STEPS.length - 1
  const [guestName = '', guestPhone = ''] = useWatch({
    control: form.control,
    name: ['guestName', 'guestPhone'],
  })
  const contactReady = facade.isAuthenticated
    ? !facade.needsContactPhone || isCompletePhone(guestPhone)
    : guestName.trim().length > 0 && isCompletePhone(guestPhone)

  const fieldsForStep = (): FieldPath<CheckoutFormValues>[] => {
    if (step === 0) {
      if (!facade.isAuthenticated) return ['guestName', 'guestPhone']
      return facade.needsContactPhone ? ['guestPhone'] : []
    }
    if (step === 2) {
      const needsPixCpf =
        form.getValues('paymentMethod') === 'PIX_ONLINE' &&
        !facade.consumer?.cpf
      return needsPixCpf ? ['guestCpf'] : []
    }
    if (step === 1 && isDelivery) {
      return facade.isAuthenticated
        ? ['deliveryZoneId', 'deliveryAddressId']
        : [
            'deliveryZoneId',
            'guestZipCode',
            'guestStreet',
            'guestNumber',
            'guestNeighborhood',
            'guestCity',
            'guestState',
          ]
    }
    return []
  }

  const goNext = async () => {
    const fields = fieldsForStep()
    const isValid = await form.trigger(fields, { shouldFocus: true })
    if (!isValid) return

    form.clearErrors(fields)

    const nextStep = Math.min(step + 1, CHECKOUT_STEPS.length - 1)
    setStep(nextStep)
    setFurthestStep((current) => Math.max(current, nextStep))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goBack = () => {
    setStep((current) => Math.max(current - 1, 0))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goToCompletedStep = (nextStep: number) => {
    if (nextStep > furthestStep) return
    setStep(nextStep)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const values = form.getValues()

  return (
    <FormBuilder<CheckoutFormValues>
      form={form}
      onSubmit={(submittedValues) => {
        if (!isLastStep) {
          void goNext()
          return
        }
        onSubmit(submittedValues)
      }}
      formProps={{ className: styles.checkoutForm }}
    >
      {() => (
        <>
          <CheckoutHeader
            backHref={backHref}
            onBackStep={step > 0 ? goBack : undefined}
            storeName={storeName}
            storeLogoUrl={storeLogoUrl}
          />
          <Box className={styles.workspace}>
            <Box
              as="aside"
              className={styles.checkoutFormSummary}
              aria-label="Seu pedido"
            >
              <Box className={styles.receiptArea}>
                <CheckoutReceipt checkout={facade} />
              </Box>
              <Box className={styles.alertsArea}>
                <CheckoutAlerts
                  isSubmitFailed={submitFailed}
                  submitErrorMessage={submitErrorMessage}
                  isStoreClosed={!isStoreOpen}
                  isBelowMinimum={isBelowMinimum}
                  minimumOrderAmount={minimumOrderAmount}
                  promotionEndedFee={promotionEndedFee}
                />
              </Box>
              <Box className={styles.footerArea}>
                <CheckoutFooter
                  disabled={!isStoreOpen || isBelowMinimum}
                  continueDisabled={step === 0 && !contactReady}
                  isLastStep={isLastStep}
                  onContinue={() => void goNext()}
                  checkout={facade}
                />
              </Box>
            </Box>

            <Box className={styles.checkoutFormDetails}>
              <Stepper
                steps={CHECKOUT_STEPS}
                step={step}
                onStepChange={goToCompletedStep}
                className={styles.stepper}
              />

              {/* WHY: a key remonta a seção a cada etapa para o riseIn
                  tocar de novo; os campos já desmontam por etapa. */}
              <Box
                as="section"
                key={step}
                className={`${motion.riseIn} ${styles.stepContent}`}
              >
                {step === 0 && <GuestContactFields checkout={facade} />}
                {step === 1 && (
                  <Box className={styles.stepFields}>
                    <ChannelFields checkout={facade} />
                    {isDelivery && <DeliveryAddressFields checkout={facade} />}
                  </Box>
                )}
                {step === 2 && (
                  <Box className={styles.stepFields}>
                    <PaymentMethodFields checkout={facade} />
                    <CheckoutCoupon checkout={facade} />
                    <Box className={styles.mobileReceipt}>
                      <CheckoutReceipt checkout={facade} />
                    </Box>
                  </Box>
                )}
                {step === 3 && (
                  <Box className={styles.review}>
                    <Box>
                      <Heading level={2} size="md">
                        Tudo certo para enviar?
                      </Heading>
                      <Text color="muted">
                        Confira os dados e confirme o pedido.
                      </Text>
                    </Box>
                    <dl className={styles.reviewList}>
                      <Box direction="row" className={styles.reviewRow}>
                        <dt>
                          <Text color="muted">Recebimento</Text>
                        </dt>
                        <dd>
                          <Text weight="semibold">
                            {values.channel === 'DELIVERY'
                              ? 'Entrega'
                              : 'Retirada'}
                          </Text>
                        </dd>
                      </Box>
                      <Box direction="row" className={styles.reviewRow}>
                        <dt>
                          <Text color="muted">Contato</Text>
                        </dt>
                        <dd>
                          <Text weight="semibold">
                            {facade.consumer?.name || values.guestName}
                            {' · '}
                            {facade.consumer?.phone || values.guestPhone}
                          </Text>
                        </dd>
                      </Box>
                      <Box direction="row" className={styles.reviewRow}>
                        <dt>
                          <Text color="muted">Pagamento</Text>
                        </dt>
                        <dd>
                          <Text weight="semibold">
                            {PAYMENT_METHOD_LABEL[values.paymentMethod]}
                          </Text>
                          {values.paymentMethod === 'CREDIT_CARD_ONLINE' &&
                            facade.store && (
                              <ReviewChosenCard unitId={facade.store.id} />
                            )}
                        </dd>
                      </Box>
                    </dl>
                    <Box className={styles.mobileReceipt}>
                      <CheckoutReceipt checkout={facade} />
                    </Box>
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        </>
      )}
    </FormBuilder>
  )
}
