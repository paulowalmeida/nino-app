import { Box } from '@nino/ds/components/Box'
import { Header } from '@nino/ds/components/Header'
import { Icon } from '@nino/ds/components/Icon'
import { Text } from '@nino/ds/components/Text'
import { useOverviewFacade } from '@pages/Overview/facades/useOverviewFacade/useOverviewFacade'
import { dateFor, greetingFor } from '@pages/Overview/utils/greeting'

import { StoreSign } from './StoreSign/StoreSign'

import motion from '@styles/motion.module.css'
import styles from './OverviewHeader.module.css'

export const OverviewHeader = () => {
  const { firstName, timezone, unit, storeOpen, setupChecklist } =
    useOverviewFacade()
  const { storeUrl } = setupChecklist
  const { isOpen } = storeOpen

  const lightStrip = isOpen
    ? `${styles.lightStrip} ${styles.lightStripOn}`
    : styles.lightStrip

  const greeting = firstName
    ? `${greetingFor(timezone)}, ${firstName}`
    : greetingFor(timezone)

  return (
    <Box as="header" className={`${motion.deal} ${styles.overviewHeader}`}>
      <Text as="p" size="xs" color="faint" className={styles.eyebrow}>
        <Text as="span">{greeting}</Text>
        <span aria-hidden="true">·</span>
        <Text as="span" className={styles.date}>
          {dateFor(timezone)}
        </Text>
      </Text>

      <Box className={styles.plate}>
        <Header
          className={styles.identity}
          level={1}
          size="2xl"
          title={unit ? `Unidade ${unit.unitName}` : 'Sua loja'}
          actions={<StoreSign />}
        />

        {storeUrl && (
          <a
            href={storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.visit}
          >
            Ver a loja
            <Icon name="arrow-up-right" size="xs" />
          </a>
        )}
      </Box>

      <span aria-hidden="true" className={lightStrip} />
    </Box>
  )
}
