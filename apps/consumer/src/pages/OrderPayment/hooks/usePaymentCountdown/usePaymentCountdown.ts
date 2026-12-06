import { useEffect, useState } from 'react'

import { ONLINE_PAYMENT_WINDOW_MS } from '@pages/order-payment/constants/online-payment-window.constants'

const URGENT_MS = 2 * 60 * 1000

/* WHY: o prazo nasce com o pedido, não com a cobrança: tentar de novo
 * no cartão ou reabrir a tela não devolve tempo. */
export const usePaymentCountdown = (createdAt: string | undefined) => {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!createdAt) return
    const tick = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(tick)
  }, [createdAt])

  const deadline = createdAt
    ? new Date(createdAt).getTime() + ONLINE_PAYMENT_WINDOW_MS
    : null
  const msLeft = deadline === null ? null : Math.max(0, deadline - now)

  return {
    msLeft,
    fractionLeft: msLeft === null ? 1 : msLeft / ONLINE_PAYMENT_WINDOW_MS,
    isUrgent: msLeft !== null && msLeft <= URGENT_MS,
    isOver: msLeft === 0,
  }
}
