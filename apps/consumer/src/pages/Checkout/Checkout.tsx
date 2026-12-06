import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'

import { ONLINE_PAYMENT_METHODS } from '@constants/online-payment-methods'
import { Box } from '@nino/ds/components/Box'
import { CheckoutEmptyCart } from '@pages/checkout/components/CheckoutEmptyCart/CheckoutEmptyCart'
import { CheckoutForm } from '@pages/checkout/components/CheckoutForm/CheckoutForm'
import { useCheckoutFacadeValue } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import { CheckoutSkeleton } from '@pages/checkout/skeletons/CheckoutSkeleton/CheckoutSkeleton'
import { orderPath } from '@utils/order-path/order-path'
import { resolveBackHref } from '@utils/resolve-back-href'
import { resolveSlug } from '@utils/resolve-slug'
import { toStoreTheme } from '@utils/toStoreTheme/toStoreTheme'

import styles from './Checkout.module.css'

export const Checkout = () => {
  const navigate = useNavigate()
  const { slug: pathSlug } = useParams()
  const slug = resolveSlug(pathSlug)
  const backHref = resolveBackHref(pathSlug)
  const checkout = useCheckoutFacadeValue(pathSlug)
  const { store, cartLines, created, setSlug } = checkout

  useEffect(() => {
    setSlug(slug ?? undefined)
  }, [slug, setSlug])

  /* WHY: como nos apps de delivery, confirmar leva direto ao acompanhamento;
     pagamento online passa antes pela tela de pagamento, porque o pedido só chega
     à loja depois de pago. `replace` tira o checkout do histórico: voltar
     não reabre a sacola já enviada. */
  useEffect(() => {
    if (!created) return
    const isPaidOnline = ONLINE_PAYMENT_METHODS.includes(created.paymentMethod)
    const nextPath = isPaidOnline
      ? `${orderPath(pathSlug, created.id)}/pagamento`
      : orderPath(pathSlug, created.id)
    const nextHref = created.trackingToken
      ? `${nextPath}?token=${created.trackingToken}`
      : nextPath
    void navigate(nextHref, { replace: true, state: { justPlaced: true } })
  }, [created, navigate, pathSlug])

  const { lastOrder } = checkout

  if (checkout.isStorePending || created) return <CheckoutSkeleton />

  if (!store) return null

  if (cartLines.length === 0) {
    if (lastOrder) return <CheckoutSkeleton />

    return <CheckoutEmptyCart backHref={backHref} />
  }

  return (
    <Box className={styles.checkoutPage} style={toStoreTheme(store)}>
      <CheckoutForm
        backHref={backHref}
        storeName={store.customName ?? store.company.name}
        storeLogoUrl={store.logoUrl}
        isStoreOpen={checkout.isStoreOpen}
        checkout={checkout}
      />
    </Box>
  )
}
