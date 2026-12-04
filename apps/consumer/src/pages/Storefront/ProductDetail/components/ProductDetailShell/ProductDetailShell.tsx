import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react'

import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Icon } from '@nino/ds/components/Icon'
import { Modal } from '@nino/ds/components/Modal'

import styles from './ProductDetailShell.module.css'

type ProductDetailShellProps = {
  isDesktop: boolean
  ariaLabel: string
  onClose: () => void
  media: ReactNode
  stickyDetails?: ReactNode
  details: ReactNode
  footer?: ReactNode
}

/**
 * Sempre uma Modal do DS. Mobile/tablet: ocupa a tela toda, sem X, só o
 * botão de voltar. Desktop: painel largo com a foto à esquerda, comportamento
 * default de abertura da Modal e sem botão de voltar — o X já fecha.
 */
export const ProductDetailShell = ({
  isDesktop,
  ariaLabel,
  onClose,
  media,
  stickyDetails,
  details,
  footer,
}: ProductDetailShellProps) => {
  /* WHY: regra "Modal, Drawer e Dialog nascem fechados" — montar a Modal já
     aberta deixa a trava de ponteiro da Ark presa no <body> e a página para
     de aceitar clique. Nasce fechada e abre depois de montar. */
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    setIsOpen(true)
  }, [])

  useLayoutEffect(() => {
    if (!isDesktop) window.scrollTo(0, 0)
  }, [isDesktop])

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open)
    if (!open) onClose()
  }

  return (
    <Modal
      open={isOpen}
      onOpenChange={handleOpenChange}
      ariaLabel={ariaLabel}
      size={isDesktop ? 'lg' : 'full'}
      dismissible={isDesktop}
      positionerClassName={styles.positioner}
      contentClassName={styles.productDetailShellPanel}
      bodyClassName={styles.productDetailShellBody}
      footerClassName={styles.productDetailShellFooter}
      footer={footer}
      body={
        <Box className={styles.productDetailShellGrid}>
          <Box className={styles.productDetailShellMedia}>
            {!media && !isDesktop && (
              <Button
                variant="ghost"
                size="icon"
                className={styles.mobileBack}
                aria-label="Voltar ao cardápio"
                onClick={onClose}
              >
                <Icon name="arrow-left" />
              </Button>
            )}
            {media}
          </Box>
          <Box className={styles.productDetailShellDetails}>
            {stickyDetails}
            {details}
          </Box>
        </Box>
      }
    />
  )
}
