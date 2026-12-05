import { useEffect } from 'react'

import { Box } from '@nino/ds/components/Box'
import { Heading } from '@nino/ds/components/Heading'
import { Icon, type IconName } from '@nino/ds/components/Icon'
import { Text } from '@nino/ds/components/Text'
import type { ConsumerNotification } from '@custom_types/notification/consumer-notification'

import styles from './StoreNotificationCard.module.css'

const notificationDate = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

const iconByType: Record<string, IconName> = {
  PROMOTION: 'gift',
  USER: 'shield',
}

type StoreNotificationCardProps = {
  notification: ConsumerNotification
  onSeen: (id: string) => void
}

export const StoreNotificationCard = ({
  notification,
  onSeen,
}: StoreNotificationCardProps) => {
  const { id, title, body, readAt, createdAt, type } = notification

  useEffect(() => {
    if (readAt) return
    onSeen(id)
  }, [id, readAt, onSeen])

  return (
    <Box
      as="article"
      direction="row"
      align="start"
      className={styles.storeNotificationCard}
      aria-labelledby={`store-${id}`}
    >
      <Box className={styles.storeNotificationCardIcon} aria-hidden="true">
        <Icon name={iconByType[type.name] ?? 'bell'} size="sm" />
      </Box>
      <Box className={styles.copy}>
        <Box direction="row" align="center" className={styles.titleLine}>
          <Heading
            level={2}
            id={`store-${id}`}
            className={styles.storeNotificationCardTitle}
          >
            {title}
          </Heading>
          {!readAt && (
            <Text as="span" className={styles.unreadDot}>
              <Text as="span" className="sr-only">
                Nova
              </Text>
            </Text>
          )}
        </Box>
        <Text as="p" className={styles.storeNotificationCardBody}>
          {body}
        </Text>
        <time className={styles.time} dateTime={createdAt}>
          {notificationDate.format(new Date(createdAt))}
        </time>
      </Box>
    </Box>
  )
}
