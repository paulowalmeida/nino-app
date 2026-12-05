import { useEffect } from 'react'
import { Link, useParams } from 'react-router'

import { Box } from '@nino/ds/components/Box'
import { Heading } from '@nino/ds/components/Heading'
import { Icon, type IconName } from '@nino/ds/components/Icon'
import { Text } from '@nino/ds/components/Text'
import type { GuestOrderStatus } from '@custom_types/order/guest-order-status'
import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'
import { useGuestOrderStatus } from '@hooks/useGuestOrderStatus/useGuestOrderStatus'
import { useMyOrders } from '@shared/hooks/useMyOrders/useMyOrders'
import { useStoreTracking } from '@hooks/useStoreTracking/useStoreTracking'
import { UpdatesEmptyIllustration } from '@shared/components/Illustrations/UpdatesEmptyIllustration/UpdatesEmptyIllustration'
import { useGuestOrders } from '@shared/hooks/useGuestOrders/useGuestOrders'
import { useConsumerNotifications } from '@shared/hooks/useConsumerNotifications/useConsumerNotifications'
import {
  markGuestOrderSeen,
  recordGuestOrderStatus,
} from '@shared/lib/last-order/last-order'
import { isTerminal } from '@utils/order-journey'
import { riseDelay } from '@utils/rise-delay'
import motion from '@styles/motion.module.css'

import { StoreNotificationCard } from './components/StoreNotificationCard/StoreNotificationCard'
import styles from './NotificationsFeed.module.css'

/**
 * Um cartão só sabe acompanhar um pedido: com token (convidado, link do
 * WhatsApp) ou por sessão (cliente logado, sem token nenhum para guardar).
 * `lastSeenEventAt` ausente marca a segunda origem — o navegador não tem
 * onde guardar "já vi isto" para um pedido que não é dele, então o cartão
 * nunca acende "Nova atualização" nesse caso.
 */
type OrderRow = {
  orderId: string
  token?: string
  lastSeenEventAt?: string | null
}

const orderDate = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

const orderIcon = (status: GuestOrderStatus['status']): IconName => {
  const icons: Record<GuestOrderStatus['status'], IconName> = {
    PENDING: 'clock',
    ACCEPTED: 'receipt',
    PREPARING: 'chef-hat',
    OUT_FOR_DELIVERY: 'motorbike',
    READY_FOR_PICKUP: 'shopping-bag',
    DELIVERED: 'check-circle',
    COMPLETED: 'check-circle',
    CANCELLED: 'x-circle',
  }

  return icons[status]
}

const latestEventAt = (order: GuestOrderStatus) =>
  order.timeline.at(-1)?.at ?? order.createdAt

const trackingHref = (reference: OrderRow, pathSlug?: string) => {
  const base = pathSlug ? `/${pathSlug}` : ''
  const query = reference.token ? `?token=${reference.token}` : ''
  return `${base}/pedido/${reference.orderId}${query}`
}

const FeedEmpty = ({ menuHref }: { menuHref: string }) => (
  <Box className={styles.emptyShell}>
    <UpdatesEmptyIllustration className={`${motion.land} ${styles.emptyArt}`} />
    <Heading
      level={2}
      className={`${motion.land} ${styles.emptyTitle}`}
      style={riseDelay(80)}
    >
      Nenhum pedido para acompanhar
    </Heading>
    <Text
      as="p"
      align="center"
      className={`${motion.land} ${styles.emptyCopy}`}
      style={riseDelay(140)}
    >
      Esta área aparece quando há um pedido em andamento, recém-concluído ou um
      aviso da loja.
    </Text>
    <Link
      to={menuHref}
      className={`${motion.land} ${styles.emptyAction}`}
      style={riseDelay(200)}
    >
      Ver cardápio
      <Icon name="arrow-right" size="sm" />
    </Link>
  </Box>
)

const OrderCardSkeleton = () => (
  <Box className={styles.rowSkeleton} aria-label="Carregando pedido" />
)

/* WHY: uma linha por pedido, inteira clicável — status, número e hora numa
   olhada. O texto longo de cada etapa fica no acompanhamento; aqui só entra
   o que muda a decisão (o motivo de um cancelamento). */
const OrderCard = ({
  reference,
  pathSlug,
  hasSession,
}: {
  reference: OrderRow
  pathSlug?: string
  hasSession: boolean
}) => {
  const { stageLabel } = useStoreTracking()
  const {
    data: order,
    isPending,
    isError,
  } = useGuestOrderStatus(reference.orderId, reference.token, hasSession)
  const eventAt = order ? latestEventAt(order) : null

  /* WHY: o "não lido" vem do que estava guardado ANTES de abrir a gaveta;
     marcar como visto aqui só vale para a próxima abertura. */
  useEffect(() => {
    if (!order || !eventAt) return
    recordGuestOrderStatus(order.id, order.status, eventAt)
    markGuestOrderSeen(order.id, eventAt)
  }, [eventAt, order])

  if (isPending) return <OrderCardSkeleton />

  if (isError || !order) {
    return (
      <Link to={trackingHref(reference, pathSlug)} className={styles.orderRow}>
        <Box className={styles.orderIcon} aria-hidden="true">
          <Icon name="alert-circle" size="sm" />
        </Box>
        <Box className={styles.orderCopy}>
          <Text as="span" className={styles.orderTitle}>
            Não foi possível atualizar este pedido
          </Text>
          <Text as="span" className={styles.orderMetaLine}>
            Toque para tentar de novo
          </Text>
        </Box>
        <Icon name="chevron-right" size="sm" className={styles.chevron} />
      </Link>
    )
  }

  const resolved = isTerminal(order.status)
  const displayEventAt = eventAt ?? order.createdAt
  const unread =
    reference.lastSeenEventAt !== undefined &&
    (!reference.lastSeenEventAt ||
      Date.parse(reference.lastSeenEventAt) < Date.parse(displayEventAt))
  const cancelReason =
    order.status === 'CANCELLED' ? order.cancellation?.reason : null

  return (
    <Link
      to={trackingHref(reference, pathSlug)}
      className={`${styles.orderRow} ${resolved ? styles.resolvedRow : ''}`}
      aria-label={`Pedido #${order.orderNumber}: ${stageLabel(order.status)}${
        unread ? ', nova atualização' : ''
      }`}
    >
      <Box className={styles.orderIcon} aria-hidden="true">
        <Icon name={orderIcon(order.status)} size="sm" />
      </Box>
      <Box className={styles.orderCopy}>
        <Box direction="row" align="center" className={styles.orderTitleLine}>
          <Text as="span" className={styles.orderTitle}>
            {stageLabel(order.status)}
          </Text>
          {unread && (
            <Text as="span" className={styles.unreadDot} aria-hidden="true" />
          )}
        </Box>
        <Text as="span" className={styles.orderMetaLine}>
          #{order.orderNumber} ·{' '}
          <time dateTime={displayEventAt}>
            {orderDate.format(new Date(displayEventAt))}
          </time>
        </Text>
        {cancelReason && (
          <Text as="span" className={styles.orderReason}>
            Motivo: {cancelReason}
          </Text>
        )}
      </Box>
      <Icon name="chevron-right" size="sm" className={styles.chevron} />
    </Link>
  )
}

/**
 * Pedidos em andamento, conclusões recentes e avisos da loja. Vive dentro da
 * gaveta da vitrine; quem dá o título e o fechar é a gaveta.
 */
export const NotificationsFeed = () => {
  const { slug } = useParams()
  const menuHref = slug ? `/${slug}` : '/'
  const { consumer } = useConsumerSession()
  const guestOrders = useGuestOrders(slug)
  const { data: myOrders } = useMyOrders(!!consumer)
  const { data: storeNotifications, markRead } =
    useConsumerNotifications(!!consumer)
  const notifications = storeNotifications ?? []

  /* WHY: quem tem conta já enxerga o histórico completo em /conta/pedidos —
     aqui só o pedido em andamento interessa, sem duplicar a lista inteira. */
  const activeMyOrders = (myOrders ?? [])
    .filter((order) => !isTerminal(order.status))
    .map((order): OrderRow => ({ orderId: order.id }))

  const orders: OrderRow[] = [...guestOrders, ...activeMyOrders]

  if (orders.length === 0 && notifications.length === 0) {
    return <FeedEmpty menuHref={menuHref} />
  }

  return (
    <Box className={styles.notificationsFeed}>
      {orders.length > 0 && (
        <Box className={styles.feedList} aria-label="Seus pedidos">
          <Text as="p" className={styles.sectionLabel}>
            Seus pedidos
          </Text>
          {orders.map((reference, index) => (
            <Box
              key={reference.orderId}
              className={motion.land}
              style={riseDelay(80 + index * 45)}
            >
              <OrderCard
                reference={reference}
                pathSlug={slug}
                hasSession={!!consumer}
              />
            </Box>
          ))}
        </Box>
      )}
      {notifications.length > 0 && (
        <Box
          className={
            orders.length > 0
              ? `${styles.feedList} ${styles.listSpaced}`
              : styles.feedList
          }
          aria-label="Avisos da loja"
        >
          <Text as="p" className={styles.sectionLabel}>
            Avisos da loja
          </Text>
          {notifications.map((notification, index) => (
            <Box
              key={notification.id}
              className={motion.land}
              style={riseDelay(80 + (orders.length + index) * 45)}
            >
              <StoreNotificationCard
                notification={notification}
                onSeen={markRead}
              />
            </Box>
          ))}
        </Box>
      )}
      {guestOrders.length > 0 && (
        <Text as="p" className={styles.retentionNote}>
          Pedidos concluídos permanecem aqui por 7 dias. Para acessar em outro
          dispositivo, use o link recebido da loja.
        </Text>
      )}
    </Box>
  )
}
