import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'

import { readGuestOrder, writeLastOrder } from '@utils/last-order'
import { resolveSlug } from '@utils/resolve-slug'

/* WHY: o token chega na URL só uma vez, vindo do checkout; guardado, ele
 * sai do endereço para não vazar num print ou compartilhamento. */
export const usePaymentOrderToken = (
  orderId: string | undefined,
  pathSlug: string | undefined
) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [routeToken] = useState(() => searchParams.get('token') ?? undefined)

  useEffect(() => {
    if (!orderId || !routeToken || !searchParams.has('token')) return

    writeLastOrder({
      orderId,
      token: routeToken,
      slug: resolveSlug(pathSlug) ?? '',
    })
    const sanitized = new URLSearchParams(searchParams)
    sanitized.delete('token')
    setSearchParams(sanitized, { replace: true })
  }, [orderId, pathSlug, routeToken, searchParams, setSearchParams])

  return routeToken ?? (orderId ? readGuestOrder(orderId)?.token : undefined)
}
