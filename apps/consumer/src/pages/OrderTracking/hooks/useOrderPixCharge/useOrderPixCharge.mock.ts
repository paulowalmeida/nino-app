export const useOrderPixChargeMock = {
  orderId: 'order-1',
  token: 'token-1',
  pixCharge: {
    attemptId: 'attempt-1',
    status: 'AWAITING_PAYMENT',
    amount: 58.9,
    copyPaste: '00020126580014br.gov.bcb.pix0136pix-sandbox',
    expiresAt: '2026-12-06T02:59:59.000Z',
  },
} as const
