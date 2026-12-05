import { Box } from '@nino/ds/components/Box'
import { Header } from '@nino/ds/components/Header'
import { Modal } from '@nino/ds/components/Modal'
import { Text } from '@nino/ds/components/Text'
import { ItemThumb } from '@shared/components/ItemThumb/ItemThumb'
import type { MenuItem } from '@shared/types/product/menu-item'
import { brl } from '@shared/utils/money/money'
import { riseDelay } from '@shared/utils/rise-delay/rise-delay'
import motion from '@styles/motion.module.css'

import styles from './ProductPreviewModal.module.css'

type ProductPreviewModalProps = {
  item: MenuItem | null
  onOpenChange: (open: boolean) => void
}

export const ProductPreviewModal = ({
  item,
  onOpenChange,
}: ProductPreviewModalProps) => (
  <Modal
    open={!!item}
    onOpenChange={onOpenChange}
    dismissible={false}
    size="lg"
    ariaLabel={item ? `Prévia de ${item.name}` : 'Prévia do produto'}
    backdropClassName={styles.backdrop}
    body={
      item && (
        <Box direction="column" gap={2}>
          <ItemThumb
            name={item.name}
            imageUrl={item.images[0]?.url}
            fallbackUrl={item.fallbackUrl}
            className={styles.photo}
          />
          <Box className={motion.land} style={riseDelay(80)}>
            <Header
              level={2}
              size="lg"
              title={item.name}
              description={item.description ?? undefined}
            />
          </Box>
          <Box className={motion.land} style={riseDelay(140)}>
            <Text
              size="lg"
              weight="bold"
              color="brand"
              className={styles.price}
            >
              {brl(item.price)}
            </Text>
          </Box>
        </Box>
      )
    }
  />
)
