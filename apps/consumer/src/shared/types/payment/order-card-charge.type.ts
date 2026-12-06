export type OrderCardCharge = {
  attemptId: string
  status:
    | 'AWAITING_PAYMENT'
    | 'PAID'
    | 'FAILED'
    | 'EXPIRED'
    | 'CANCELLED'
    | 'REFUNDED'
  amount: number
  isCardSaved: boolean
}
