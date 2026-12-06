import { Box } from '@nino/ds/components/Box'
import { Eyebrow } from '@nino/ds/components/Eyebrow'
import { Heading } from '@nino/ds/components/Heading'
import { Text } from '@nino/ds/components/Text'

import styles from './SavedCardsHeader.module.css'

export const SavedCardsHeader = () => (
  <Box as="header">
    <Eyebrow>Cartões</Eyebrow>
    <Heading level={2} size="lg" color="muted">
      Cartões salvos nesta loja
    </Heading>
    <Text className={styles.savedCardsHeaderNote}>
      Cada loja guarda os próprios cartões. Para salvar um, marque a opção na
      hora de pagar com cartão.
    </Text>
  </Box>
)
