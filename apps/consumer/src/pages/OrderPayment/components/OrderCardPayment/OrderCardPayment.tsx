import { Controller } from 'react-hook-form'

import { Alert } from '@nino/ds/components/Alert'
import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Checkbox } from '@nino/ds/components/Checkbox'
import { Heading } from '@nino/ds/components/Heading'
import { Icon } from '@nino/ds/components/Icon'
import { Label } from '@nino/ds/components/Label'
import { RadioGroup } from '@nino/ds/components/RadioGroup'
import { Text } from '@nino/ds/components/Text'
import { mergeClasses } from '@nino/ds/mergeClasses'
import { NewCardFields } from '@pages/order-payment/components/NewCardFields/NewCardFields'
import { NEW_CARD_OPTION } from '@pages/order-payment/constants/new-card-option.constants'
import { useOrderPaymentFacade } from '@pages/order-payment/facades/useOrderPaymentFacade/useOrderPaymentFacade'
import { brl } from '@utils/money/money'
import {
  savedCardExpiryLabel,
  savedCardLabel,
} from '@utils/saved-card-label/saved-card-label'

import styles from './OrderCardPayment.module.css'
import motion from '@styles/motion.module.css'

/* WHY: o cartão é cobrado na hora; aprovado, o status do pedido muda e a
 * página leva ao acompanhamento. Recusado, o cliente corrige aqui mesmo. */
export const OrderCardPayment = () => {
  const {
    cardForm,
    savedCards,
    isNewCard,
    canSaveCard,
    payWithCard,
    isPayingWithCard,
    cardPaymentError,
    totalAmount,
    countdown,
  } = useOrderPaymentFacade()
  const cardOptions = [
    ...savedCards.map((card) => ({
      value: card.id,
      label: savedCardLabel(card),
      description: `${card.holderName} · ${savedCardExpiryLabel(card)}`,
    })),
    {
      value: NEW_CARD_OPTION,
      label: 'Usar outro cartão',
      description: 'Crédito, à vista',
    },
  ]

  return (
    <Box
      as="form"
      onSubmit={payWithCard}
      aria-busy={isPayingWithCard}
      className={mergeClasses(
        styles.cardPayment,
        isPayingWithCard && styles.cardPaymentBusy
      )}
    >
      <Heading level={2} size="sm" id="card-choice" className={styles.title}>
        {savedCards.length > 0 ? 'Com qual cartão?' : 'Dados do cartão'}
      </Heading>

      {savedCards.length > 0 && (
        <Controller
          control={cardForm.control}
          name="cardChoice"
          render={({ field }) => (
            <RadioGroup
              variant="card"
              aria-labelledby="card-choice"
              options={cardOptions}
              value={field.value}
              onValueChange={field.onChange}
              className={styles.choices}
            />
          )}
        />
      )}

      {isNewCard && <NewCardFields />}

      {isNewCard && canSaveCard && (
        <Controller
          control={cardForm.control}
          name="saveCard"
          render={({ field }) => (
            <Label className={styles.saveCard}>
              <Checkbox
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
              />
              <Box className={styles.saveCardLabel}>
                Salvar este cartão nesta loja
                <Text as="span" size="xs" className={styles.saveCardNote}>
                  Na próxima, é só escolher e pagar.
                </Text>
              </Box>
            </Label>
          )}
        />
      )}

      {cardPaymentError && !isPayingWithCard && (
        <Alert
          variant="error"
          title="Pagamento não aprovado"
          className={styles.declined}
        >
          {cardPaymentError}
        </Alert>
      )}

      <Box className={styles.payBar}>
        <Button
          type="submit"
          size="lg"
          loading={isPayingWithCard}
          loadingIndicator="dots"
          disabled={countdown.isOver}
          className={mergeClasses(styles.payAction, motion.press)}
        >
          {isPayingWithCard
            ? 'Confirmando com o banco'
            : `Pagar ${totalAmount ? brl(totalAmount) : ''}`.trim()}
        </Button>
        <Text as="p" size="xs" className={styles.secureNote}>
          <Icon name="lock" size="sm" aria-hidden />O número do cartão vai
          direto ao processador. A loja não o vê.
        </Text>
      </Box>
    </Box>
  )
}
