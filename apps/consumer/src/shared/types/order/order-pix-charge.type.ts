export type OrderPixCharge = {
  attemptId: string
  status:
    | 'AWAITING_PAYMENT'
    | 'PAID'
    | 'FAILED'
    | 'EXPIRED'
    | 'CANCELLED'
    | 'REFUNDED'
  amount: number
  copyPaste: string
  expiresAt: string | null
}
