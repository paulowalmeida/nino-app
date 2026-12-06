export const useOrderPaymentFacadeMock = {
  backHref: '/loja',
  awaitingOrder: {
    orderNumber: 72,
    status: 'PENDING',
    details: { paymentMethod: 'PIX_ONLINE', paymentStatus: 'PENDING' },
  },
  paidOrder: {
    orderNumber: 72,
    status: 'PENDING',
    details: { paymentMethod: 'PIX_ONLINE', paymentStatus: 'PAID' },
  },
}
