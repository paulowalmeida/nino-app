import { render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { useCheckoutFacadeValue } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import { useCheckoutResume } from '@pages/checkout/hooks/useCheckoutResume/useCheckoutResume'

import { Checkout } from './Checkout'
import { checkoutMock } from './Checkout.mock'

const { navigate } = vi.hoisted(() => ({ navigate: vi.fn() }))

vi.mock('react-router', () => ({
  Link: ({ children, to }: { children: ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
  useNavigate: () => navigate,
  useParams: () => ({ slug: checkoutMock.pathSlug }),
}))
vi.mock('@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade')
vi.mock('@pages/checkout/hooks/useCheckoutResume/useCheckoutResume')
vi.mock('@pages/checkout/components/CheckoutForm/CheckoutForm', () => ({
  CheckoutForm: () => <div>checkout form</div>,
}))
vi.mock('@pages/checkout/skeletons/CheckoutSkeleton/CheckoutSkeleton', () => ({
  CheckoutSkeleton: () => <div>loading</div>,
}))

describe('Checkout', () => {
  it('shows the empty-bag direction when there is no active order', () => {
    const setSlug = vi.fn()
    vi.mocked(useCheckoutFacadeValue).mockReturnValue({
      store: { id: 'store-1', company: { name: 'Bistrô do Zé' } },
      isStorePending: false,
      cartLines: [],
      created: undefined,
      setSlug,
      isHoursPending: false,
      hours: [],
    } as never)
    vi.mocked(useCheckoutResume).mockReturnValue(null)

    render(<Checkout />)

    expect(screen.getByText('Sua sacola está vazia')).toBeInTheDocument()
    expect(setSlug).toHaveBeenCalledWith(checkoutMock.pathSlug)
  })

  it('goes straight to tracking once the order is placed, without a token when logged in', () => {
    vi.mocked(useCheckoutFacadeValue).mockReturnValue({
      store: { id: 'store-1', company: { name: 'Bistrô do Zé' } },
      isStorePending: false,
      cartLines: [],
      created: {
        id: 'order-1',
        trackingToken: undefined,
      },
      setSlug: vi.fn(),
      isHoursPending: false,
      hours: [],
    } as never)
    vi.mocked(useCheckoutResume).mockReturnValue(null)

    render(<Checkout />)

    expect(navigate).toHaveBeenCalledWith('/loja-do-ze/pedido/order-1', {
      replace: true,
      state: { justPlaced: true },
    })
  })

  it('sends an online Pix order to the payment screen first', () => {
    vi.mocked(useCheckoutFacadeValue).mockReturnValue({
      store: { id: 'store-1', company: { name: 'Bistrô do Zé' } },
      isStorePending: false,
      cartLines: [],
      created: {
        id: 'order-1',
        trackingToken: 'token-1',
        paymentMethod: 'PIX_ONLINE',
      },
      setSlug: vi.fn(),
      isHoursPending: false,
      hours: [],
    } as never)
    vi.mocked(useCheckoutResume).mockReturnValue(null)

    render(<Checkout />)

    expect(navigate).toHaveBeenCalledWith(
      '/loja-do-ze/pedido/order-1/pagamento?token=token-1',
      {
        replace: true,
        state: { justPlaced: true },
      }
    )
  })
})
