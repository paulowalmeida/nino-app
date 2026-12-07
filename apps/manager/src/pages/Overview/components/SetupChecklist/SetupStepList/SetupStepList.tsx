import { Link } from 'react-router'

import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Icon } from '@nino/ds/components/Icon'
import { ListRow } from '@nino/ds/components/ListRow'
import { Text } from '@nino/ds/components/Text'
import type { SetupStep } from '@pages/Overview/types/SetupStep.type'

import styles from './SetupStepList.module.css'

type SetupStepListProps = {
  steps: SetupStep[]
}

export const SetupStepList = ({ steps }: SetupStepListProps) => (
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
)
