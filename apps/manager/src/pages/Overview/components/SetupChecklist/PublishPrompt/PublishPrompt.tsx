import { Alert } from '@nino/ds/components/Alert'
import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Text } from '@nino/ds/components/Text'
import { useOverviewFacade } from '@pages/Overview/facades/useOverviewFacade/useOverviewFacade'

import styles from './PublishPrompt.module.css'

export const PublishPrompt = () => {
  const { publishStore } = useOverviewFacade()
  const { publish, isPublishing, errorMessage, missingSteps } = publishStore

  return (
    <Box direction="column" gap={3} className={styles.publishPrompt}>
      <Text size="sm" color="muted">
        Publique para os clientes encontrarem sua loja e fazerem pedidos.
      </Text>

      {errorMessage && (
        <Alert
          variant="error"
          title={
            missingSteps.length > 0
              ? 'Ainda falta antes de publicar'
              : 'A loja não foi publicada'
          }
        >
          {missingSteps.length > 0 ? (
            <Box as="ul" className={styles.missing}>
              {missingSteps.map((title) => (
                <li key={title}>{title}</li>
              ))}
            </Box>
          ) : (
            errorMessage
          )}
        </Alert>
      )}

      <Box direction="row">
        <Button onClick={publish} loading={isPublishing}>
          Publicar loja
        </Button>
      </Box>
    </Box>
  )
}
