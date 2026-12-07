import { Link } from 'react-router'

import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Card } from '@nino/ds/components/Card'
import { Eyebrow } from '@nino/ds/components/Eyebrow'
import { Heading } from '@nino/ds/components/Heading'
import { Icon } from '@nino/ds/components/Icon'
import { ListRow } from '@nino/ds/components/ListRow'
import { ProgressLine } from '@nino/ds/components/ProgressLine'
import { Text } from '@nino/ds/components/Text'
import { useOverviewFacade } from '@pages/Overview/facades/useOverviewFacade/useOverviewFacade'

import motion from '@styles/motion.module.css'
import styles from './SetupChecklist.module.css'

export const SetupChecklist = () => {
  const { setupChecklist } = useOverviewFacade()
  const { steps, doneCount, isComplete, isPending } = setupChecklist

  if (isPending || isComplete) return null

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
              Deixe sua loja pronta para vender
            </Heading>
          </Box>
          <Text size="sm" color="muted">
            {doneCount} de {steps.length} concluídos
          </Text>
        </Box>

        <ProgressLine
          value={doneCount}
          max={steps.length}
          size="sm"
          label="Primeiros passos concluídos"
          className={styles.progress}
        />

        <Box as="ul">
          {steps.map((step) => (
            <ListRow key={step.key}>
              <Icon
                name={step.isDone ? 'check-circle' : 'circle'}
                size="md"
                className={step.isDone ? styles.stepDone : styles.stepPending}
              />
              <Box direction="column" gap={0.5} className={styles.stepText}>
                <Text
                  size="sm"
                  weight="semibold"
                  color={step.isDone ? 'muted' : 'strong'}
                >
                  {step.title}
                </Text>
                {!step.isDone && (
                  <Text size="sm" color="muted">
                    {step.hint}
                  </Text>
                )}
              </Box>
              {!step.isDone && (
                <Button asChild variant="secondary" size="sm">
                  <Link to={step.to} relative="path">
                    Configurar
                  </Link>
                </Button>
              )}
            </ListRow>
          ))}
        </Box>
      </Card>
    </Box>
  )
}
