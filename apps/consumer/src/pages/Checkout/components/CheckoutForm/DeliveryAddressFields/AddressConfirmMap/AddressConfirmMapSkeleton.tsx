import { Box } from '@nino/ds/components/Box'
import { Icon } from '@nino/ds/components/Icon'
import { Skeleton } from '@nino/ds/components/Skeleton'

import styles from './AddressConfirmMap.module.css'

/** Espelha o AddressConfirmMap: mapa, endereço do pino e ações. */
export const AddressConfirmMapSkeleton = () => (
  <Box
    direction="column"
    gap={3}
    className={styles.addressConfirm}
    aria-hidden="true"
  >
    <Box className={styles.frame}>
      <Skeleton className={styles.map} />
    </Box>

    <Box direction="row" gap={3} className={styles.addressSummary}>
      <Icon name="map-pin" size="sm" className={styles.addressPin} />
      <Box direction="column" gap={0.5} className={styles.addressText}>
        <Skeleton className={styles.addressLinePlaceholder} />
        <Skeleton className={styles.addressDetailPlaceholder} />
      </Box>
    </Box>

    <Box direction="row" gap={2} className={styles.actions}>
      <Skeleton className={styles.actionPlaceholder} />
      <Skeleton className={styles.actionPlaceholder} />
    </Box>
  </Box>
)
