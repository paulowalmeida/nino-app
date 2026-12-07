import { createBrowserRouter, Navigate, type RouteObject } from 'react-router'

import { RouteErrorBoundary } from '@shared/components/RouteErrorBoundary/RouteErrorBoundary'

const storefrontLazy = () =>
  import('@pages/Storefront/Storefront').then(({ Storefront }) => ({
    Component: Storefront,
  }))

const productDetailLazy = () =>
  import('@pages/Storefront/ProductDetail/ProductDetail').then(
    ({ ProductDetail }) => ({ Component: ProductDetail })
  )

const packageDetailLazy = () =>
  import('@pages/Storefront/PackageDetail/PackageDetail').then(
    ({ PackageDetail }) => ({ Component: PackageDetail })
  )

const checkoutLazy = () =>
  import('@pages/checkout/Checkout').then(({ Checkout }) => ({
    Component: Checkout,
  }))

const orderTrackingLazy = () =>
  import('@pages/order-tracking/OrderTracking').then(({ OrderTracking }) => ({
    Component: OrderTracking,
  }))

const orderPaymentLazy = () =>
  import('@pages/order-payment/OrderPayment').then(({ OrderPayment }) => ({
    Component: OrderPayment,
  }))

const storeLayoutLazy = () =>
  import('@layouts/StoreLayout/StoreLayout').then(({ StoreLayout }) => ({
    Component: StoreLayout,
  }))

const authenticatedLayoutLazy = () =>
  import('@layouts/AuthenticatedLayout/AuthenticatedLayout').then(
    ({ AuthenticatedLayout }) => ({ Component: AuthenticatedLayout })
  )

const accountLayoutLazy = () =>
  import('@layouts/AccountLayout/AccountLayout').then(({ AccountLayout }) => ({
    Component: AccountLayout,
  }))

const profileLazy = () =>
  import('@pages/Profile/AccountProfile').then(({ AccountProfile }) => ({
    Component: AccountProfile,
  }))

const addressesLazy = () =>
  import('@pages/Addresses/Addresses').then(
    ({ Addresses: AccountAddresses }) => ({
      Component: AccountAddresses,
    })
  )

const ordersLazy = () =>
  import('@pages/Orders/AccountOrders/AccountOrders').then(
    ({ AccountOrders }) => ({
      Component: AccountOrders,
    })
  )

const paymentLazy = () =>
  import('@pages/AccountPayment/AccountPayment').then(({ AccountPayment }) => ({
    Component: AccountPayment,
  }))

const invoicesLazy = () =>
  import('@pages/AccountInvoices/AccountInvoices').then(
    ({ AccountInvoices }) => ({
      Component: AccountInvoices,
    })
  )

const accountChildren: RouteObject[] = [
  { index: true, element: <Navigate to="dados" replace /> },
  { path: 'dados', lazy: profileLazy },
  { path: 'enderecos', lazy: addressesLazy },
  { path: 'pedidos', lazy: ordersLazy },
  { path: 'pagamento', lazy: paymentLazy },
  { path: 'notas', lazy: invoicesLazy },
]

const consumerAccountRoute: RouteObject = {
  path: 'conta',
  lazy: authenticatedLayoutLazy,
  children: [{ lazy: accountLayoutLazy, children: accountChildren }],
}

const storeChildren: RouteObject[] = [
  {
    lazy: storefrontLazy,
    children: [
      { index: true },
      // CONSTRAINT: fora do subdomínio a unidade é o 2º segmento (`/empresa/centro`)
      { path: ':unitKey' },
      { path: 'produto/:productId', lazy: productDetailLazy },
      { path: 'promocao/:promotionId', lazy: packageDetailLazy },
      { path: 'conta/conversas' },
    ],
  },
  { path: 'checkout', lazy: checkoutLazy },
  { path: 'pedido/:orderId', lazy: orderTrackingLazy },
  { path: 'pedido/:orderId/pagamento', lazy: orderPaymentLazy },
  consumerAccountRoute,
]

const storeRoute = (path?: string): RouteObject => ({
  ...(path ? { path } : {}),
  lazy: storeLayoutLazy,
  errorElement: <RouteErrorBoundary />,
  children: storeChildren,
})

export const router = createBrowserRouter([storeRoute(), storeRoute(':slug')])
