import { useLocation, useNavigate } from 'react-router'

import { Icon } from '@nino/ds/components/Icon'
import { Button } from '@nino/ds/components/Button'
import { Menu } from '@nino/ds/components/Menu'
import { Text } from '@nino/ds/components/Text'
import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'
import { useHasActiveOrder } from '@shared/hooks/useHasActiveOrder/useHasActiveOrder'
import { buildSignInHref } from '@shared/utils/sign-in-href/sign-in-href'
import { AccountDrawer } from '@shared/components/AccountDrawer/AccountDrawer'
import { useAccountDrawerStore } from '@shared/states/accountDrawer/accountDrawer.state'

import styles from './TabBar.module.css'

type TabBarProps = {
  base: string
  /** Quantos itens estão na sacola. Sem `onOpenCart`, o atalho não existe. */
  cartCount?: number
  /** Abre a sacola. Só a vitrine tem sacola, então o atalho é opcional. */
  onOpenCart?: () => void
  /** Abre a busca do cardápio. Só a vitrine tem cardápio, então é opcional. */
  onOpenSearch?: () => void
  /** Abre os cupons da loja. Só existe quando a vitrine tem oferta. */
  onOpenCoupons?: () => void
  onOpenStoreInfo?: () => void
  /** Painéis da vitrine abertos agora: a aba deles acende no lugar do Início. */
  isCartOpen?: boolean
  isSearchOpen?: boolean
  isCouponsOpen?: boolean
  /** Fecha as gavetas da vitrine quando outra aba assume a tela. */
  onClosePanels?: () => void
}

export const TabBar = ({
  base,
  cartCount = 0,
  onOpenCart,
  onOpenSearch,
  onOpenCoupons,
  onOpenStoreInfo,
  isCartOpen = false,
  isSearchOpen = false,
  isCouponsOpen = false,
  onClosePanels,
}: TabBarProps) => {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const { consumer } = useConsumerSession()
  const isAccountOpen = useAccountDrawerStore((state) => state.isOpen)
  const setIsAccountOpen = useAccountDrawerStore((state) => state.setOpen)
  const slug = base.startsWith('/') ? base.slice(1).split('/')[0] : undefined
  const hasActiveOrder = useHasActiveOrder(slug)

  const home = base || '/'
  const notifications = `${base}/conta/conversas`
  const isNotifications = pathname.startsWith(notifications)
  /* WHY: gaveta aberta é onde a pessoa está agora — ela acende, e a página
     por trás dela (Início ou conta) apaga até a gaveta fechar */
  const isPanelOpen = isCartOpen || isSearchOpen || isCouponsOpen
  const isOverlayOpen = isPanelOpen || isAccountOpen
  const isHomePage = pathname === home || pathname === `${home}/`
  const isHome = isHomePage && !isOverlayOpen
  const isAccount =
    isAccountOpen ||
    (pathname.startsWith(`${base}/conta`) && !isNotifications && !isPanelOpen)

  /* WHY: visitante não tem conta para mostrar — o Perfil abre o login direto,
     igual ao ícone do header no desktop. */
  const handleAccount = () => {
    if (!consumer) {
      void navigate(buildSignInHref(`${pathname}${search}`))
      return
    }
    onClosePanels?.()
    setIsAccountOpen(!isAccountOpen)
  }

  const closeOverlays = () => {
    onClosePanels?.()
    setIsAccountOpen(false)
  }

  /* a aba de uma gaveta da vitrine tira a da conta da frente */
  const panelTab = (open?: () => void) =>
    open &&
    (() => {
      setIsAccountOpen(false)
      open()
    })
  const handleSearch = panelTab(onOpenSearch)
  const handleCart = panelTab(onOpenCart)
  const handleCoupons = panelTab(onOpenCoupons)

  const handleNotifications = () => {
    closeOverlays()
    void navigate(notifications)
  }

  const handleHome = () => {
    closeOverlays()
    if (!isHomePage) {
      navigate(home)
      return
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' })
  }

  return (
    <>
      {/* WHY: três abas para o que se usa a toda hora; o resto vai no Mais —
          seis alvos numa tela de 360px apertavam rótulo e polegar. */}
      <nav className={styles.bar} aria-label="Atalhos">
        <Button
          variant="ghost"
          onClick={handleHome}
          aria-current={isHome ? 'page' : undefined}
          aria-label={isHomePage ? 'Voltar ao topo do cardápio' : 'Ir ao cardápio'}
          className={isHome ? `${styles.home} ${styles.homeOn}` : styles.home}
        >
          <Text as="span" className={styles.homeRing}>
            <Icon name="home" />
          </Text>
          <Text as="span" className={styles.tabBarLabel}>
            Início
          </Text>
        </Button>

        {handleSearch && (
          <Button
            variant="ghost"
            onClick={handleSearch}
            aria-expanded={isSearchOpen}
            className={`${styles.tabBarTab} ${isSearchOpen ? styles.tabOn : ''}`}
            aria-label="Buscar no cardápio"
          >
            <Icon name="search" />
            <Text as="span" className={styles.tabBarLabel}>
              Busca
            </Text>
          </Button>
        )}

        {handleCart && (
          <Button
            variant="ghost"
            onClick={handleCart}
            aria-expanded={isCartOpen}
            className={`${styles.tabBarTab} ${isCartOpen ? styles.tabOn : ''}`}
            aria-label={
              cartCount > 0
                ? `Sacola com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`
                : 'Sacola vazia'
            }
          >
            <Text as="span" className={styles.cartIcon}>
              <Icon name="bag" />
              {cartCount > 0 && (
                <Text as="span" className={styles.cartBadge}>
                  {cartCount}
                </Text>
              )}
            </Text>
            <Text as="span" className={styles.tabBarLabel}>
              Sacola
            </Text>
          </Button>
        )}

        {/* tablet: cabe tudo na barra; o Mais só existe no celular */}
        {handleCoupons && (
          <Button
            variant="ghost"
            onClick={handleCoupons}
            aria-haspopup="dialog"
            aria-expanded={isCouponsOpen}
            className={`${styles.tabBarTab} ${styles.wideOnly} ${isCouponsOpen ? styles.tabOn : ''}`}
          >
            <Icon name="tag" />
            <Text as="span" className={styles.tabBarLabel}>
              Cupons
            </Text>
          </Button>
        )}

        <Button
          variant="ghost"
          onClick={handleNotifications}
          aria-current={isNotifications ? 'page' : undefined}
          aria-label={
            hasActiveOrder ? 'Avisos — pedido em andamento' : 'Avisos'
          }
          className={`${styles.tabBarTab} ${styles.wideOnly} ${isNotifications ? styles.tabOn : ''}`}
        >
          <Text as="span" className={styles.moreIcon}>
            <Icon name="bell" />
            {hasActiveOrder && (
              <Text as="span" aria-hidden="true" className={styles.moreDot} />
            )}
          </Text>
          <Text as="span" className={styles.tabBarLabel}>
            Avisos
          </Text>
        </Button>

        <Button
          variant="ghost"
          onClick={handleAccount}
          aria-haspopup="dialog"
          aria-expanded={isAccountOpen}
          className={`${styles.tabBarTab} ${styles.wideOnly} ${isAccount ? styles.tabOn : ''}`}
        >
          <Icon name="user" />
          <Text as="span" className={styles.tabBarLabel}>
            Perfil
          </Text>
        </Button>

        <Menu
          placement="top-end"
          trigger={
            <Button
              variant="ghost"
              aria-label={
                hasActiveOrder
                  ? 'Mais opções — pedido em andamento'
                  : 'Mais opções'
              }
              className={`${styles.tabBarTab} ${styles.narrowOnly} ${isAccount || isNotifications || isCouponsOpen ? styles.tabOn : ''}`}
            >
              <Text as="span" className={styles.moreIcon}>
                <Icon name="more-horizontal" />
                {hasActiveOrder && (
                  <Text
                    as="span"
                    aria-hidden="true"
                    className={styles.moreDot}
                  />
                )}
              </Text>
              <Text as="span" className={styles.tabBarLabel}>
                Mais
              </Text>
            </Button>
          }
          items={[
            ...(handleCoupons
              ? [
                  {
                    value: 'coupons',
                    label: 'Cupons',
                    icon: <Icon name="tag" />,
                    onSelect: handleCoupons,
                  },
                ]
              : []),
            ...(onOpenStoreInfo
              ? [
                  {
                    value: 'store-info',
                    label: 'Detalhes da loja',
                    icon: <Icon name="info" />,
                    onSelect: onOpenStoreInfo,
                  },
                ]
              : []),
            {
              value: 'notices',
              label: 'Avisos',
              icon: (
                <Text as="span" className={styles.moreIcon}>
                  <Icon name="bell" />
                  {hasActiveOrder && (
                    <Text
                      as="span"
                      aria-hidden="true"
                      className={styles.moreDot}
                    />
                  )}
                </Text>
              ),
              onSelect: handleNotifications,
            },
            {
              value: 'profile',
              label: 'Perfil',
              icon: <Icon name="user" />,
              onSelect: handleAccount,
            },
          ]}
        />
      </nav>

      <AccountDrawer
        open={isAccountOpen && !!consumer}
        onOpenChange={setIsAccountOpen}
        base={base}
      />
    </>
  )
}
