import { Image } from '@nino/ds/components/Image'
import { Box } from '@nino/ds/components/Box'
import { Text } from '@nino/ds/components/Text'
import { Button } from '@nino/ds/components/Button'
import { Heading } from '@nino/ds/components/Heading'
import { Icon } from '@nino/ds/components/Icon'
import { Menu } from '@nino/ds/components/Menu'
import { useNavigate } from 'react-router'
import { useStorefrontFacade } from '@pages/Storefront/facades/useStorefrontFacade/useStorefrontFacade'
import { useStoreHome } from '@hooks/useStoreHome/useStoreHome'
import { isOpen } from '@utils/store-info'
import { displayName, storeInitials } from '@utils/store-info'
import { riseDelay } from '@utils/rise-delay'
import {
  storeThemeBannerUrl,
  storeThemeLogoUrl,
} from '@utils/store-theme/store-theme'
import { unitLocationLabel } from '@shared/utils/unit-location/unit-location'
import { isStoreSubdomain } from '@utils/resolve-slug'

import styles from './StoreIdentity.module.css'
import motion from '@styles/motion.module.css'

export const StoreIdentity = () => {
  const { store, isHoursPending, hours, estimatedMinutes } =
    useStorefrontFacade()
  const navigate = useNavigate()
  if (!store) return null
  const isStoreOpen = isHoursPending || isOpen(store, hours)
  const logoUrl = storeThemeLogoUrl(store)
  const hasCustomBanner = Boolean(storeThemeBannerUrl(store))
  const { showLogo } = useStoreHome()
  const storeUnits = store.units ?? []
  const goToUnit = (unit: (typeof storeUnits)[number]) => () => {
    const query = `?unidade=${encodeURIComponent(unit.unitKey)}`
    void navigate(
      isStoreSubdomain() ? `/${query}` : `/${store.companySlug}${query}`
    )
  }

  return (
    <Box
      direction="row"
      className={`${styles.identityRow} ${
        hasCustomBanner ? styles.afterCustomBanner : ''
      }`}
    >
      {showLogo && (
        <Box className={styles.logoTile}>
          <Image
            src={logoUrl}
            alt=""
            className={styles.logoImg}
            wrapperClassName={styles.logoStack}
            placeholder={
              logoUrl ? (
                <Box className={styles.logoPlaceholder} aria-hidden="true" />
              ) : (
                <Text as="span" className={styles.logoFallback}>
                  {storeInitials(store)}
                </Text>
              )
            }
          />
        </Box>
      )}

      <Box className={styles.identity}>
        <Heading level={1} className={`${motion.deal} ${styles.name}`}>
          {store.company.name || displayName(store)}
        </Heading>
        <Box
          direction="row"
          className={`${motion.deal} ${styles.identityMeta}`}
          style={riseDelay(70)}
        >
          <Text
            as="span"
            className={
              isStoreOpen
                ? `${styles.storeIdentityStatus} ${styles.statusOn}`
                : styles.storeIdentityStatus
            }
          >
            <span
              className={
                isStoreOpen ? `${styles.dot} ${styles.dotOn}` : styles.dot
              }
              aria-hidden="true"
            />
            {isStoreOpen ? 'Aberto agora' : 'Fechado'}
          </Text>
          {isStoreOpen && estimatedMinutes ? (
            <Text as="span" className={styles.time}>
              ~{estimatedMinutes} min
            </Text>
          ) : null}
          {storeUnits.length > 1 && (
            <Menu
              placement="bottom-start"
              contentClassName={styles.unitMenuPanel}
              trigger={
                <Button
                  variant="ghost"
                  size="sm"
                  className={styles.unitPicker}
                  aria-label="Trocar unidade"
                >
                  <Text as="span">{unitLocationLabel(storeUnits, store)}</Text>
                  <Icon name="chevron-down" />
                </Button>
              }
              header={<Text as="span">Escolha uma unidade</Text>}
              items={storeUnits.map((unit) => ({
                value: unit.unitKey,
                label: unitLocationLabel(storeUnits, unit),
                onSelect: goToUnit(unit),
              }))}
            />
          )}
        </Box>
      </Box>
    </Box>
  )
}
