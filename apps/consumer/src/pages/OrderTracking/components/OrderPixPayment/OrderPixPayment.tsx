import { Alert } from '@nino/ds/components/Alert'
import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Clipboard } from '@nino/ds/components/Clipboard'
import { Heading } from '@nino/ds/components/Heading'
import { LoadingDots } from '@nino/ds/components/LoadingDots'
import { QRCode } from '@nino/ds/components/QRCode'
import { Skeleton } from '@nino/ds/components/Skeleton'
import { Text } from '@nino/ds/components/Text'
import { useOrderTrackingFacade } from '@pages/order-tracking/facades/useOrderTrackingFacade/useOrderTrackingFacade'
import { clockLabel } from '@utils/clock/clock'
import { brl } from '@utils/money/money'

import styles from './OrderPixPayment.module.css'

/* WHY: a loja aceitou, mas a cozinha só começa com o Pix pago. Some
 * sozinho quando o status do pedido trouxer a baixa. */
export const OrderPixPayment = () => {
  const { pixCharge, isPixPending, isPixError, retryPixCharge } =
    useOrderTrackingFacade()

  return (
    <Box as="section" className={styles.pixPayment} aria-live="polite">
      <Heading level={2} size="md">
        Pague o Pix para a loja começar
      </Heading>

      {isPixError ? (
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
      ) : isPixPending || !pixCharge ? (
        <Skeleton className={styles.qrPlaceholder} aria-label="Gerando o Pix" />
      ) : (
        <>
          <Text size="lg" weight="semibold">
            {brl(pixCharge.amount)}
          </Text>
          <QRCode
            value={pixCharge.copyPaste}
            size={200}
            label="QR code do Pix"
            className={styles.qrCode}
          />
          <Box className={styles.copyPaste}>
            <Text size="sm" color="muted">
              Ou copie o código e cole no app do banco
            </Text>
            <Clipboard value={pixCharge.copyPaste} />
          </Box>
          {pixCharge.expiresAt && (
            <Text size="sm" color="muted">
              Vale até {clockLabel(pixCharge.expiresAt)}
            </Text>
          )}
          <Text size="sm" className={styles.waiting}>
            <LoadingDots visible label="Aguardando o pagamento" />
            Aguardando o pagamento
          </Text>
        </>
      )}
    </Box>
  )
}
