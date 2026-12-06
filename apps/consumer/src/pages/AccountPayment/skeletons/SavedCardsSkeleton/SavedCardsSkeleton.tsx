import { Box } from '@nino/ds/components/Box'

import styles from './SavedCardsSkeleton.module.css'

export const SavedCardsSkeleton = () => (
  <Box aria-label="Carregando cartões" className={styles.savedCardsSkeleton}>
    <Box className={styles.savedCardsSkeletonCard} />
    <Box className={styles.savedCardsSkeletonCard} />
  </Box>
)
