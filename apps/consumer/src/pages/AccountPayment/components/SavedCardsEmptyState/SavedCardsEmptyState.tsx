import { EmptyState } from '@nino/ds/components/EmptyState'
import { Icon } from '@nino/ds/components/Icon'

import styles from './SavedCardsEmptyState.module.css'

export const SavedCardsEmptyState = () => (
  <EmptyState
    size="md"
    className={styles.savedCardsEmptyState}
    illustration={<Icon name="payment-card" className={styles.emptyIcon} />}
    title="Nenhum cartão salvo"
  >
    Na hora de pagar com cartão, marque “Salvar este cartão nesta loja”. Na
    próxima compra, é só escolher e pagar.
  </EmptyState>
)
