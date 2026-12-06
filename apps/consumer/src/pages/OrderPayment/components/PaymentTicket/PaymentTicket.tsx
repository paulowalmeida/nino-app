import type { ReactNode } from 'react'
import { mergeClasses } from '@nino/ds/mergeClasses'

import { Box } from '@nino/ds/components/Box'
import { ProgressLine } from '@nino/ds/components/ProgressLine'
import { Skeleton } from '@nino/ds/components/Skeleton'
import { Text } from '@nino/ds/components/Text'
import { useOrderPaymentFacade } from '@pages/order-payment/facades/useOrderPaymentFacade/useOrderPaymentFacade'
import { countdownLabel } from '@pages/order-payment/utils/countdown-label/countdown-label'
import { brl } from '@utils/money/money'

import styles from './PaymentTicket.module.css'
import motion from '@styles/motion.module.css'

type PaymentTicketProps = { children: ReactNode }

/* WHY: a comanda destacável da passagem de cozinha: o total e o prazo em
 * cima, o meio de pagamento abaixo do picote. */
export const PaymentTicket = ({ children }: PaymentTicketProps) => {
  const { totalAmount, countdown } = useOrderPaymentFacade()
  const { msLeft, fractionLeft, isUrgent, isOver } = countdown

  return (
    <Box as="section" className={mergeClasses(styles.ticket, motion.riseIn)}>
      <Box direction="row" className={styles.ticketHead}>
        <Box className={styles.total}>
          <Text as="span" size="sm" className={styles.totalLabel}>
            Total a pagar
          </Text>
          {totalAmount ? (
            <Text as="span" className={styles.totalAmount}>
              {brl(totalAmount)}
            </Text>
          ) : (
            <Skeleton className={styles.totalPlaceholder} />
          )}
        </Box>
        {msLeft !== null && (
          <Box
            className={mergeClasses(
              styles.deadline,
              isUrgent && styles.deadlineUrgent
            )}
            role="timer"
            aria-live="off"
          >
            <Text as="span" className={styles.deadlineClock}>
              {isOver ? '0:00' : countdownLabel(msLeft)}
            </Text>
            <Text as="span" size="xs" className={styles.deadlineLabel}>
              {isOver ? 'prazo encerrado' : 'para pagar'}
            </Text>
          </Box>
        )}
      </Box>
      <ProgressLine
        value={Math.round(fractionLeft * 100)}
        size="sm"
        label="Tempo restante para pagar"
        className={mergeClasses(
          styles.deadlineBar,
          isUrgent && styles.deadlineBarUrgent
        )}
      />
      <Box aria-hidden className={styles.perforation} />
      <Box className={styles.ticketBody}>{children}</Box>
    </Box>
  )
}
