import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Heading } from '@nino/ds/components/Heading'
import { Icon } from '@nino/ds/components/Icon'
import { Text } from '@nino/ds/components/Text'
import { AccountDrawer } from '@shared/components/AccountDrawer/AccountDrawer'
import { useAccountLayoutFacade } from '../../facades/useAccountLayoutFacade/useAccountLayoutFacade'
import { firstName } from '@shared/utils/consumer-name/consumer-name'
import { greeting } from '@shared/utils/greeting/greeting'

import styles from './AccountHeader.module.css'
import motion from '@styles/motion.module.css'

const since = new Intl.DateTimeFormat('pt-BR', {
  month: 'long',
  year: 'numeric',
})

export const AccountHeader = () => {
  const { slug } = useParams()
  const base = slug ? `/${slug}` : ''
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const { consumer } = useAccountLayoutFacade()

  if (!consumer) return null

  const name = consumer.profileCompletedAt ? firstName(consumer.name) : null

  return (
    <Box
      as="header"
      direction="row"
      className={`${motion.deal} ${styles.accountHeader}`}
    >
      <Link
        to={base || '/'}
        className={`${motion.press} ${styles.back}`}
        aria-label="Voltar para a loja"
      >
        <Icon name="arrow-left" />
      </Link>

      <Button
        type="button"
        variant="ghost"
        className={`${motion.press} ${styles.menu}`}
        onClick={() => setIsMenuOpen(true)}
        aria-label="Abrir seções da conta"
        aria-expanded={isMenuOpen}
      >
        <Icon name="menu" />
      </Button>

      <Box className={styles.identity}>
        <Heading
          level={1}
          size="xl"
          color="muted"
          className={styles.accountHeaderTitle}
        >
          {greeting()}
          {name ? `, ${name}` : ''}
        </Heading>
        <Text className={styles.since}>
          na casa desde {since.format(new Date(consumer.createdAt))}
        </Text>
      </Box>

      <AccountDrawer
        open={isMenuOpen}
        onOpenChange={setIsMenuOpen}
        base={base}
      />
    </Box>
  )
}
