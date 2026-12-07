import { Navigate } from 'react-router'

import { Box } from '@nino/ds/components/Box'
import { OrderCardPayment } from '@pages/order-payment/components/OrderCardPayment/OrderCardPayment'
import { OrderPaymentHeader } from '@pages/order-payment/components/OrderPaymentHeader/OrderPaymentHeader'
import { OrderPixPayment } from '@pages/order-payment/components/OrderPixPayment/OrderPixPayment'
import { PaymentTicket } from '@pages/order-payment/components/PaymentTicket/PaymentTicket'
import { useOrderPaymentFacade } from '@pages/order-payment/facades/useOrderPaymentFacade/useOrderPaymentFacade'
import { PoweredBy } from '@shared/components/PoweredBy/PoweredBy'

import styles from './OrderPayment.module.css'

export const OrderPayment = () => {
  const {
    backHref,
    trackingHref,
    orderNumber,
    leaveForTracking,
    paid,
    paymentMethod,
    orderId,
    token,
    unitId,
    totalAmount,
  } = useOrderPaymentFacade()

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
        <PaymentTicket>
          {paymentMethod === 'CREDIT_CARD_ONLINE' ? (
            <OrderCardPayment
              orderId={orderId}
              token={token}
              unitId={unitId}
              totalAmount={totalAmount}
            />
          ) : (
            <OrderPixPayment />
          )}
        </PaymentTicket>
      </Box>

      <Box className={styles.orderPaymentFooter}>
        <PoweredBy compact />
      </Box>
    </Box>
  )
}
