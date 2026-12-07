import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Card } from '@nino/ds/components/Card'
import { Clipboard } from '@nino/ds/components/Clipboard'
import { Eyebrow } from '@nino/ds/components/Eyebrow'
import { Heading } from '@nino/ds/components/Heading'
import { ProgressLine } from '@nino/ds/components/ProgressLine'
import { Text } from '@nino/ds/components/Text'
import { useOverviewFacade } from '@pages/Overview/facades/useOverviewFacade/useOverviewFacade'
import { storeUrlFor } from '@shared/utils/store-url/store-url'

import motion from '@styles/motion.module.css'
import { SetupStepList } from './SetupStepList/SetupStepList'
import styles from './SetupChecklist.module.css'

export const SetupChecklist = () => {
  const { setupChecklist, unit } = useOverviewFacade()
  const { steps, extras, doneCount, isReady, isHidden, isPending, dismiss } =
    setupChecklist

  if (isPending || isHidden) return null

  return (
    <Box
      as="section"
      aria-labelledby="setup-checklist-title"
      className={styles.setupChecklist}
    >
      <Card variant="flat" padding="lg" className={motion.deal}>
        <Box direction="row" justify="between" align="end" gap={3} wrap>
          <Box direction="column" gap={1}>
            <Eyebrow>Primeiros passos</Eyebrow>
            <Heading level={2} size="md" id="setup-checklist-title">
              {isReady
                ? 'Sua loja está no ar'
                : 'Deixe sua loja pronta para vender'}
            </Heading>
          </Box>
          {isReady ? (
            <Button variant="ghost" size="sm" onClick={dismiss}>
              Ocultar
            </Button>
          ) : (
            <Text size="sm" color="muted">
              {doneCount} de {steps.length} concluídos
            </Text>
          )}
        </Box>

        {isReady ? (
          <Box direction="column" gap={2} className={styles.share}>
            <Text size="sm" color="muted">
              Mande o link para seus clientes e divulgue nas redes.
            </Text>
            {unit && (
              <Clipboard
                value={storeUrlFor(unit.unitSlug, window.location.hostname)}
              />
            )}
          </Box>
        ) : (
          <>
            <ProgressLine
              value={doneCount}
              max={steps.length}
              size="sm"
              label="Primeiros passos concluídos"
              className={styles.progress}
            />
            <SetupStepList steps={steps} />
          </>
        )}

        {isReady && extras.length > 0 && (
          <Box direction="column" gap={1} className={styles.extras}>
            <Eyebrow>Para ir além</Eyebrow>
            <SetupStepList steps={extras} />
          </Box>
        )}
      </Card>
    </Box>
  )
}
