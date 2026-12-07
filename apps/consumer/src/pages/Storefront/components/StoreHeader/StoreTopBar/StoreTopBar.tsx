import { useLocation, useNavigate } from 'react-router'

import { Menu } from '@nino/ds/components/Menu'
import { Box } from '@nino/ds/components/Box'
import { Text } from '@nino/ds/components/Text'
import { Icon } from '@nino/ds/components/Icon'
import { Image } from '@nino/ds/components/Image'
import { Button } from '@nino/ds/components/Button'
import { useStorefrontFacade } from '@pages/Storefront/facades/useStorefrontFacade/useStorefrontFacade'
import { useStoreHome } from '@hooks/useStoreHome/useStoreHome'
import { useHasActiveOrder } from '@shared/hooks/useHasActiveOrder/useHasActiveOrder'
import { displayName, isOpen, storeInitials } from '@utils/store-info'
import { firstName } from '@shared/utils/consumer-name/consumer-name'
import { formatPhone } from '@utils/phone'
import { storeThemeLogoUrl } from '@utils/store-theme/store-theme'
import { buildSignInHref } from '@shared/utils/sign-in-href/sign-in-href'
import { ACCOUNT_SECTIONS } from '@shared/constants/account-sections'
import { unitLocationLabel } from '@shared/utils/unit-location/unit-location'
import { unitPath } from '@utils/unit-path/unit-path'

import styles from './StoreTopBar.module.css'

type StoreTopBarProps = {
  slug: string
  /** Verdadeiro quando a busca da página já passou por baixo do topo. */
  isDocked: boolean
}
export const StoreTopBar = ({ slug, isDocked }: StoreTopBarProps) => {
  const {
    store,
    sections,
    cartCount,
    setCartOpen,
    setSearchOpen,
    consumer,
    logout,
    hours,
    isHoursPending,
    setInfoOpen,
    promotionPanelOffers,
    setCouponsOpen,
  } = useStorefrontFacade()
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const hasActiveOrder = useHasActiveOrder(slug || undefined)
  if (!store) return null

  const base = slug ? `/${slug}` : ''
  const go = (path: string) => () => void navigate(`${base}${path}`)

  /* o primeiro nome basta na barra: nome inteiro estoura a coluna e vira
     reticências, que não identificam ninguém */
  const named = consumer?.profileCompletedAt
    ? (firstName(consumer.name) ?? consumer.name)
    : formatPhone(consumer?.phone ?? '')

  const isStoreOpen = isHoursPending || isOpen(store, hours)
  const logoUrl = storeThemeLogoUrl(store)
  const { showLogo } = useStoreHome()
  const storeUnits = store.units ?? []

  const goToUnit = (unit: (typeof storeUnits)[number]) => () => {
    void navigate(unitPath(store.companySlug, unit))
  }

  return (
    <Box
      as="header"
      className={isDocked ? `${styles.bar} ${styles.barDocked}` : styles.bar}
    >
      <Box direction="row" className={styles.storeTopBarInner}>
        <a href={base || '/'} className={styles.storeTopBarBrand}>
          {showLogo && (
            <Box className={styles.storeTopBarLogo} aria-hidden="true">
              <Image
                src={logoUrl}
                alt=""
                className={styles.logoImg}
                wrapperClassName={styles.logoStack}
                placeholder={
                  logoUrl ? (
                    <Box
                      className={styles.logoPlaceholder}
                      aria-hidden="true"
                    />
                  ) : (
                    <Box className={styles.logoFallback} aria-hidden="true">
                      {storeInitials(store)}
                    </Box>
                  )
                }
              />
            </Box>
          )}
          <Text as="span" className={styles.storeName}>
            {store.company.name || displayName(store)}
          </Text>
        </a>

        <Box direction="row" className={styles.tools}>
          {storeUnits.length > 1 && (
            <Menu
              placement="bottom"
              contentClassName={styles.unitMenuPanel}
              trigger={
                <Button
                  variant="ghost"
                  className={styles.unitPicker}
                  aria-label="Trocar unidade"
                >
                  <Text as="span" className={styles.unitPickerLabels}>
                    {storeUnits.map((unit) => (
                      <Text
                        key={unit.unitKey}
                        as="span"
                        aria-hidden={unit.unitKey !== store.unitKey}
                        className={
                          unit.unitKey === store.unitKey
                            ? styles.unitPickerLabel
                            : `${styles.unitPickerLabel} ${styles.unitPickerSizer}`
                        }
                      >
                        {unitLocationLabel(storeUnits, unit)}
                      </Text>
                    ))}
                  </Text>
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

          <Box direction="row" className={styles.storeMeta}>
            <Text
              as="span"
              className={
                isStoreOpen
                  ? `${styles.metaStatus} ${styles.metaStatusOn}`
                  : styles.metaStatus
              }
            >
              <span
                className={
                  isStoreOpen ? `${styles.dot} ${styles.dotOn}` : styles.dot
                }
                aria-hidden="true"
              />
              {isStoreOpen ? 'Aberto' : 'Fechado'}
            </Text>
          </Box>

          {sections.length > 0 && (
            <Button
              variant="ghost"
              size="icon"
              className={`${styles.iconBtn} ${styles.searchEntry}`}
              onClick={() => setSearchOpen(true)}
              aria-label="Buscar no cardápio"
              aria-haspopup="dialog"
            >
              <Icon name="search" />
            </Button>
          )}

          {promotionPanelOffers.length > 0 && (
            <Button
              variant="ghost"
              size="icon"
              className={`${styles.iconBtn} ${styles.couponsEntry}`}
              onClick={() => setCouponsOpen(true)}
              aria-label="Cupons da loja"
              aria-haspopup="dialog"
            >
              <Icon name="tag" />
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            className={`${styles.iconBtn} ${styles.storeInfoEntry}`}
            onClick={() => setInfoOpen(true)}
            aria-label="Informações da loja"
          >
            <Icon name="info" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className={`${styles.iconBtn} ${styles.notificationsEntry}`}
            onClick={go('/conta/conversas')}
            aria-label={
              hasActiveOrder
                ? 'Notificações do pedido — pedido em andamento'
                : 'Notificações do pedido'
            }
          >
            <Icon name="bell" />
            {hasActiveOrder && (
              <Text
                as="span"
                aria-hidden="true"
                className={styles.activeOrderDot}
              />
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className={`${styles.iconBtn} ${styles.cartEntry}`}
            onClick={() => setCartOpen(true)}
            aria-label={
              cartCount > 0
                ? `Sacola com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`
                : 'Sacola vazia'
            }
          >
            <Icon name="bag" />
            {cartCount > 0 && (
              <Text as="span" className={styles.cartBadge}>
                {cartCount}
              </Text>
            )}
          </Button>

          {consumer ? (
            <Menu
              contentClassName={styles.menuPanel}
              trigger={
                <Button
                  variant="ghost"
                  className={`${styles.account} ${styles.accountEntry}`}
                  aria-label={`Sua conta — ${named}`}
                >
                  {consumer.photoUrl ? (
                    <Image
                      src={consumer.photoUrl}
                      alt=""
                      className={styles.accountPhoto}
                      wrapperClassName={styles.accountPhotoWrap}
                      placeholder={
                        <Box
                          className={styles.accountPhotoPlaceholder}
                          aria-hidden="true"
                        />
                      }
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <Icon name="user" />
                  )}
                  <Text as="span" className={styles.accountName}>
                    {named}
                  </Text>
                </Button>
              }
              items={[
                ...ACCOUNT_SECTIONS.map(({ to, label, icon, soon }) => ({
                  value: to,
                  /* o item do Menu do DS só aceita texto: o selo vai junto */
                  label: soon ? `${label} · em breve` : label,
                  icon: <Icon name={icon} />,
                  onSelect: go(`/conta/${to}`),
                })),
                { separator: true },
                {
                  value: 'logout',
                  label: 'Sair',
                  icon: <Icon name="logout" />,
                  destructive: true,
                  onSelect: logout,
                },
              ]}
            />
          ) : (
            <Button
              variant="ghost"
              size="icon"
              className={`${styles.signIn} ${styles.accountEntry}`}
              onClick={() =>
                void navigate(buildSignInHref(`${pathname}${search}`))
              }
              aria-label="Entrar na sua conta"
            >
              <Icon name="user" />
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  )
}
