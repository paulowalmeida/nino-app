import { useEffect, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'

import type { Address } from '@custom_types/address/address'
import type { CartLine } from '@custom_types/cart/cart-line'
import type { CheckoutFormValues } from '@pages/checkout/types/checkout/CheckoutFormValues.type'
import type { Consumer } from '@custom_types/consumer/consumer'
import type { PublicDeliveryZone } from '@custom_types/delivery-zone/PublicDeliveryZone.type'
import type { PaymentMethod } from '@custom_types/order/payment-method'
import type { PublicPromotion } from '@custom_types/promotion/public-promotion.type'
import type { Store } from '@custom_types/store/store'
import { checkoutTotals } from '@pages/checkout/utils/checkout-totals/checkout-totals'
import { orderOffers } from '@pages/checkout/utils/order-offers/order-offers'
import { promotionUnavailableFee } from '@pages/checkout/utils/promotion-unavailable/promotion-unavailable'
import { eligibleSubtotal } from '@utils/eligible-subtotal/eligible-subtotal'
import { couponApplies } from '@pages/checkout/utils/coupon-applies/coupon-applies'
import { couponBlocker } from '@utils/coupon-blocker/coupon-blocker'
import { pickFreeDeliveryOffer } from '@utils/free-delivery/free-delivery'
import { useDeliveryQuote } from '@pages/checkout/hooks/useDeliveryQuote/useDeliveryQuote'
import { usePlaceOrder } from '@pages/checkout/hooks/usePlaceOrder/usePlaceOrder'
import { writeLastOrder } from '@utils/last-order'
import { ApiError } from '@nino/lib/utils/api-error'
import { formatPhone } from '@utils/phone'
import { isMissingOnlineCard } from '@pages/checkout/utils/missing-online-card/missing-online-card'
import { useCardChoiceStore } from '@shared/states/card-choice/card-choice.state'

type UseCheckoutWorkflowParams = {
  store: Store | undefined
  consumer: Consumer | null
  addresses: Address[]
  zones: PublicDeliveryZone[]
  isLoadingZones: boolean
  cartLines: CartLine[]
  estimatedMinutes: number | undefined
  paymentOptions: PaymentMethod[] | undefined
  minimumOrderAmount?: number | undefined
  clearCart: () => void
  slug: string | undefined
  freeDelivery?: PublicPromotion
  freeDeliveryOffers?: PublicPromotion[]
  giftOffers?: PublicPromotion[]
  packageOffers?: PublicPromotion[]
  coupon?: PublicPromotion
  refetchOffers?: () => unknown
}

/** WHY: concentra o formulário, a cotação e a criação em uma única instância. */
export const useCheckoutWorkflow = ({
  store,
  consumer,
  addresses,
  zones,
  isLoadingZones,
  cartLines,
  estimatedMinutes,
  paymentOptions: configuredPaymentOptions,
  minimumOrderAmount,
  clearCart,
  slug,
  freeDelivery,
  freeDeliveryOffers = [],
  giftOffers = [],
  packageOffers = [],
  coupon,
  refetchOffers,
}: UseCheckoutWorkflowParams) => {
  const isAuthenticated = consumer !== null
  /* WHY: conta de e-mail/Google sem telefone confirmado ainda precisa de um
     contato no pedido; ele vai só no pedido, sem virar identidade da conta. */
  const needsContactPhone = isAuthenticated && !consumer?.phone
  const paymentOptions = configuredPaymentOptions ?? ['CASH']
  const form = useForm<CheckoutFormValues>({
    defaultValues: { channel: 'DELIVERY', paymentMethod: 'CASH' },
  })
  const {
    mutate: createOrder,
    isPending: isSubmitting,
    isError: submitFailed,
    error: submitError,
    data: created,
  } = usePlaceOrder(isAuthenticated, needsContactPhone)

  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = form

  const channel = useWatch({ control, name: 'channel' })
  const paymentMethod = useWatch({ control, name: 'paymentMethod' })
  const deliveryZoneId = useWatch({ control, name: 'deliveryZoneId' })
  const deliveryAddressId = useWatch({ control, name: 'deliveryAddressId' })
  const guestLatitude = useWatch({ control, name: 'guestLatitude' })
  const guestLongitude = useWatch({ control, name: 'guestLongitude' })
  const selectedAddress = addresses.find(({ id }) => id === deliveryAddressId)
  const guestPoint =
    guestLatitude !== undefined && guestLongitude !== undefined
      ? { latitude: guestLatitude, longitude: guestLongitude }
      : undefined
  const {
    quote,
    isFetching: isQuoting,
    isError: isDeliveryQuoteError,
    refetch: retryDeliveryQuote,
  } = useDeliveryQuote(
    store?.id,
    isAuthenticated ? selectedAddress : guestPoint
  )

  useEffect(() => {
    if (isAuthenticated && !deliveryAddressId && addresses[0]) {
      setValue('deliveryAddressId', addresses[0].id)
    }
  }, [addresses, deliveryAddressId, isAuthenticated, setValue])

  useEffect(() => {
    if (!consumer) return
    if (consumer.name) setValue('guestName', consumer.name)
    if (consumer.phone) setValue('guestPhone', formatPhone(consumer.phone))
  }, [consumer, setValue])

  useEffect(() => {
    setValue('deliveryZoneId', quote?.id)
  }, [quote?.id, setValue])

  /** WHY: loja sem zona de entrega deve iniciar em retirada. */
  useEffect(() => {
    if (!isLoadingZones && zones.length === 0) setValue('channel', 'PICKUP')
  }, [isLoadingZones, zones.length, setValue])

  /**
   * WHY: a sacola só esvazia depois que a confirmação existe. Limpar junto com o
   * envio faz a tela de sacola vazia piscar no intervalo entre o carrinho
   * (store externa) e o `created` (estado da mutation) se atualizarem.
   */
  useEffect(() => {
    if (created) clearCart()
  }, [created, clearCart])

  const isDelivery = channel === 'DELIVERY'
  const zone = zones.find(({ id }) => id === deliveryZoneId) ?? quote
  /* WHY: depois do 409 a campanha não vale mais para este pedido, mesmo que a
   * vitrine ainda não tenha recarregado a lista de campanhas. */
  const [promotionEndedFee, setPromotionEndedFee] = useState<number | null>(
    null
  )
  const packageCart = cartLines.find(({ item }) => item.package)?.item.package
  const packageRequest = packageCart
    ? { promotionId: packageCart.promotionId, groups: packageCart.groups }
    : undefined

  const offers = orderOffers({
    freeDelivery:
      pickFreeDeliveryOffer(freeDeliveryOffers, zone?.id) ?? freeDelivery,
    giftOffers,
    packageOffer: packageOffers.find(
      ({ id }) => id === packageCart?.promotionId
    ),
    coupon,
    hasPromotionEnded: promotionEndedFee !== null,
  })
  const {
    subtotal,
    deliveryFee,
    deliveryDiscount,
    freeDeliveryCoverage,
    promotionDiscount,
    appliedDiscount,
    appliedGift,
    appliedPackage,
    total,
    deliveryNote,
  } = checkoutTotals({
    cartLines,
    isDelivery,
    zone,
    estimatedMinutes,
    ...offers,
    paymentMethod,
  })
  const isCouponEligible =
    !!coupon &&
    promotionEndedFee === null &&
    couponApplies(coupon, {
      subtotal,
      isFreeDeliveryApplied: freeDeliveryCoverage === 'applied',
      paymentMethod,
      eligibleSubtotal: eligibleSubtotal(cartLines, coupon.eligibleProductIds),
    })
  const couponBlockerOf = (promotion: PublicPromotion) =>
    couponBlocker(promotion, {
      subtotal,
      paymentMethod,
      eligibleSubtotal: eligibleSubtotal(
        cartLines,
        promotion.eligibleProductIds
      ),
    })
  const minimum = minimumOrderAmount ?? 0
  const isBelowMinimum = minimum > 0 && subtotal < minimum

  const onSubmit = (values: CheckoutFormValues) => {
    if (!store || isBelowMinimum) return
    const { cardChoice } = useCardChoiceStore.getState()
    if (isMissingOnlineCard(values.paymentMethod, store.id, cardChoice)) {
      form.setError('paymentMethod', { message: 'Escolha o cartão' })
      return
    }

    createOrder(
      {
        values,
        store,
        cartLines,
        promotions: {
          couponCode: isCouponEligible
            ? (coupon?.code ?? undefined)
            : undefined,
          selectedPromotionId:
            isCouponEligible && coupon && !coupon.code ? coupon.id : undefined,
          expectsFreeDelivery: freeDeliveryCoverage === 'applied',
          expectsDiscount: promotionDiscount > 0,
          expectsGift: !!appliedGift,
          expectsPackage: !!appliedPackage,
          package: packageRequest,
        },
      },
      {
        onError: (error) => {
          const fee = promotionUnavailableFee(error)
          if (fee === null) return
          setPromotionEndedFee(fee)
          void refetchOffers?.()
        },
        onSuccess: (order) => {
          if (!order.trackingToken) return
          writeLastOrder({
            orderId: order.id,
            token: order.trackingToken,
            slug: slug ?? '',
          })
        },
      }
    )
  }

  return {
    form,
    register,
    control,
    errors,
    onSubmit,
    isDelivery,
    isAuthenticated,
    needsContactPhone,
    consumer,
    addresses,
    paymentMethod,
    paymentOptions,
    zone,
    subtotal,
    deliveryFee,
    deliveryDiscount,
    freeDeliveryCoverage,
    promotionDiscount,
    appliedDiscount,
    appliedGift,
    appliedPackage,
    coupon,
    isCouponEligible,
    couponBlockerOf,
    total,
    deliveryNote,
    promotionEndedFee:
      submitFailed && promotionUnavailableFee(submitError) !== null
        ? promotionEndedFee
        : null,
    created,
    isSubmitting,
    submitFailed,
    submitErrorMessage:
      submitError instanceof ApiError && submitError.status === 429
        ? 'Muitas tentativas em pouco tempo. Aguarde alguns segundos e tente novamente.'
        : submitError instanceof Error
          ? submitError.message
          : undefined,
    isQuoting,
    isDeliveryQuoteError,
    retryDeliveryQuote,
    minimumOrderAmount: minimum,
    isBelowMinimum,
  }
}
