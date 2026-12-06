import { Link } from 'react-router'

import { Box } from '@nino/ds/components/Box'
import { Heading } from '@nino/ds/components/Heading'
import { Icon } from '@nino/ds/components/Icon'
import { Text } from '@nino/ds/components/Text'

import styles from './OrderPaymentHeader.module.css'

type OrderPaymentHeaderProps = {
  backHref: string
  orderNumber?: number
}

export const OrderPaymentHeader = ({
  backHref,
  orderNumber,
}: OrderPaymentHeaderProps) => (
  <Box as="header" direction="row" className={styles.orderPaymentHeader}>
    <Link to={backHref} className={styles.back} aria-label="Voltar para a loja">
      <Icon name="arrow-left" />
    </Link>
    <Box>
      <Heading level={1} className={styles.orderPaymentHeaderTitle}>
        Pagamento
      </Heading>
      {orderNumber !== undefined && (
        <Text as="p" className={styles.code}>
          Pedido #{orderNumber}
        </Text>
      )}
    </Box>
  </Box>
)
