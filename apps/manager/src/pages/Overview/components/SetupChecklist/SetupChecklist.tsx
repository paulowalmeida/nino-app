import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Card } from '@nino/ds/components/Card'
import { Clipboard } from '@nino/ds/components/Clipboard'
import { Heading } from '@nino/ds/components/Heading'
import { ProgressLine } from '@nino/ds/components/ProgressLine'
import { Text } from '@nino/ds/components/Text'
import { useOverviewFacade } from '@pages/Overview/facades/useOverviewFacade/useOverviewFacade'
import { storeUrlFor } from '@shared/utils/store-url/store-url'

import motion from '@styles/motion.module.css'
import { PublishPrompt } from './PublishPrompt/PublishPrompt'
import { SetupStepList } from './SetupStepList/SetupStepList'
import styles from './SetupChecklist.module.css'

const headingFor = (isReady: boolean, isPublished: boolean) => {
  if (isPublished) return 'Sua loja está no ar'
  if (isReady) return 'Tudo pronto para abrir'
  return 'Deixe sua loja pronta para vender'
}

export const SetupChecklist = () => {
  const { setupChecklist, unit } = useOverviewFacade()
  const {
    steps,
    extras,
    doneCount,
    isReady,
    isPublished,
    isHidden,
    isPending,
    dismiss,
  } = setupChecklist

  if (isPending || isHidden) return null

  const isBuilding = !isReady && !isPublished

  return (
    <Box
      as="section"
      aria-labelledby="setup-checklist-title"
      className={styles.setupChecklist}
    >
      <Card variant="flat" padding="lg" className={motion.deal}>
        <Box direction="row" justify="between" align="center" gap={3} wrap>
          <Heading level={2} size="md" id="setup-checklist-title">
            {headingFor(isReady, isPublished)}
          </Heading>
          {isBuilding && (
            <Text size="sm" color="muted">
              {doneCount} de {steps.length} concluídos
            </Text>
          )}
          {isPublished && (
            <Button variant="ghost" size="sm" onClick={dismiss}>
              Ocultar
            </Button>
          )}
        </Box>

        {isBuilding && (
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

        {isReady && !isPublished && <PublishPrompt />}

        {isPublished && (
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
        )}

        {isPublished && extras.length > 0 && (
          <Box direction="column" gap={1} className={styles.extras}>
            <Heading level={3} size="sm">
              Para ir além
            </Heading>
            <SetupStepList steps={extras} />
          </Box>
        )}
      </Card>
    </Box>
  )
}
