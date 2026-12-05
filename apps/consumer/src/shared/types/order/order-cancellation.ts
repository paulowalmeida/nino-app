/** Quem cancelou e o motivo informado; a loja sempre informa um. */
export type OrderCancellation = {
  by: 'CONSUMER' | 'UNIT' | 'BACKOFFICE'
  reason: string | null
}
