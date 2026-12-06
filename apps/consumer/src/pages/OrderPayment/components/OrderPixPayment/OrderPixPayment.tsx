import { Alert } from '@nino/ds/components/Alert'
import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Clipboard } from '@nino/ds/components/Clipboard'
import { QRCode } from '@nino/ds/components/QRCode'
import { Skeleton } from '@nino/ds/components/Skeleton'
import { Text } from '@nino/ds/components/Text'
import { mergeClasses } from '@nino/ds/mergeClasses'
import { PIX_PAYMENT_STEPS } from '@pages/order-payment/constants/pix-payment-steps.constants'
import { useOrderPaymentFacade } from '@pages/order-payment/facades/useOrderPaymentFacade/useOrderPaymentFacade'
import { riseDelay } from '@utils/rise-delay'

import styles from './OrderPixPayment.module.css'
import motion from '@styles/motion.module.css'

/* WHY: o pedido só vai para a loja depois do Pix pago. A tela some sozinha
 * quando o status do pedido trouxer a baixa. */
export const OrderPixPayment = () => {
  const { pixCharge, isPixPending, isPixError, retryPixCharge } =
    useOrderPaymentFacade()

  if (isPixError) {
    return (
      <Alert variant="error" title="Não conseguimos gerar o Pix">
        <Button
          variant="secondary"
          size="sm"
          className={styles.retryAction}
          onClick={() => retryPixCharge()}
        >
          Tentar de novo
        </Button>
      </Alert>
    )
  }

  return (
    <Box className={styles.pixPayment}>
      <Box className={styles.qrPlate}>
        {isPixPending || !pixCharge ? (
          <Skeleton
            className={styles.qrPlaceholder}
            aria-label="Gerando o Pix"
          />
        ) : (
          <Box className={mergeClasses(styles.qrPrint, motion.unroll)}>
            <QRCode
              value={pixCharge.copyPaste}
              size={200}
              label="QR code do Pix"
            />
            <span aria-hidden className={styles.scanLine} />
          </Box>
        )}
      </Box>

      <Text as="p" size="sm" className={styles.qrCaption}>
        Aponte a câmera do app do banco
      </Text>

      {pixCharge && (
        <Box
          className={mergeClasses(styles.copyPaste, motion.riseIn)}
          style={riseDelay(220)}
        >
          <Text as="span" size="sm" className={styles.copyPasteLabel}>
            Pix copia e cola
          </Text>
          <Clipboard value={pixCharge.copyPaste} />
        </Box>
      )}

      <ol className={styles.steps}>
        {PIX_PAYMENT_STEPS.map((step, index) => (
          <li
            key={step}
            className={mergeClasses(styles.step, motion.deal)}
            style={riseDelay(320 + index * 70)}
          >
            <span aria-hidden className={styles.stepNumber}>
              {index + 1}
            </span>
            <Text as="span" size="sm">
              {step}
            </Text>
          </li>
        ))}
      </ol>

      <Box
        direction="row"
        className={styles.waiting}
        role="status"
        aria-live="polite"
      >
        <span aria-hidden className={styles.waitingPulse} />
        <Box>
          <Text as="span" size="sm" weight="semibold">
            Aguardando o pagamento
          </Text>
          <Text as="span" size="xs" className={styles.waitingNote}>
            A tela avança sozinha quando o banco confirmar.
          </Text>
        </Box>
      </Box>
    </Box>
  )
}
