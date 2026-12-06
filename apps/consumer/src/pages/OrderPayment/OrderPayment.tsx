import { Navigate } from 'react-router'

import { Box } from '@nino/ds/components/Box'
import { OrderPaymentHeader } from '@pages/order-payment/components/OrderPaymentHeader/OrderPaymentHeader'
import { OrderPixPayment } from '@pages/order-payment/components/OrderPixPayment/OrderPixPayment'
import { useOrderPaymentFacade } from '@pages/order-payment/facades/useOrderPaymentFacade/useOrderPaymentFacade'
import { PoweredBy } from '@shared/components/PoweredBy/PoweredBy'

import styles from './OrderPayment.module.css'

export const OrderPayment = () => {
  const { backHref, trackingHref, orderNumber, leaveForTracking, paid } =
    useOrderPaymentFacade()

  if (leaveForTracking) {
    return (
      <Navigate
        to={trackingHref}
        replace
        state={paid ? { justPlaced: true } : undefined}
      />
    )
  }

  return (
    <Box className={styles.orderPaymentPage}>
      <Box className={styles.orderPaymentShell}>
        <OrderPaymentHeader backHref={backHref} orderNumber={orderNumber} />
        <OrderPixPayment />
      </Box>

      <Box className={styles.orderPaymentFooter}>
        <PoweredBy compact />
      </Box>
    </Box>
  )
}
