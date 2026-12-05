import { useNavigate } from 'react-router'

import { Box } from '@nino/ds/components/Box'

import { useIsDesktop } from '@pages/Storefront/hooks/useIsDesktop/useIsDesktop'
import { resolveBackHref } from '@utils/resolve-back-href'
import { riseDelay } from '@utils/rise-delay'
import motion from '@styles/motion.module.css'

import { ProductAddBar } from './components/ProductAddBar/ProductAddBar'
import { ProductChoices } from './components/ProductChoices/ProductChoices'
import { ProductDetailShell } from './components/ProductDetailShell/ProductDetailShell'
import { ProductHero } from './components/ProductHero/ProductHero'
import { ProductNotes } from './components/ProductNotes/ProductNotes'
import { ProductReplacementDialog } from './components/ProductReplacementDialog/ProductReplacementDialog'
import { ProductSummary } from './components/ProductSummary/ProductSummary'
import { ProductUnavailable } from './components/ProductUnavailable/ProductUnavailable'
import { useProductDetailFacade } from './facades/useProductDetailFacade/useProductDetailFacade'
import { ProductDetailSkeleton } from './skeletons/ProductDetailSkeleton/ProductDetailSkeleton'

export const ProductDetail = () => {
  const { product, slug, isProductPending, isProductError, isStorePending } =
    useProductDetailFacade()
  const navigate = useNavigate()
  const isDesktop = useIsDesktop()
  const closeToMenu = () => navigate(resolveBackHref(slug))

  const shellProps = {
    isDesktop,
    ariaLabel: product?.name ?? 'Produto',
    onClose: closeToMenu,
  }

  if (isStorePending || isProductPending) {
    return (
      <ProductDetailShell
        {...shellProps}
        media={null}
        details={<ProductDetailSkeleton />}
      />
    )
  }

  if (isProductError || !product) {
    return (
      <ProductDetailShell
        {...shellProps}
        media={null}
        details={<ProductUnavailable />}
      />
    )
  }

  return (
    <ProductDetailShell
      {...shellProps}
      media={<ProductHero />}
      stickyDetails={<ProductSummary compact />}
      details={
        <>
          <Box className={motion.land} style={riseDelay(80)}>
            <ProductSummary />
          </Box>
          <Box className={motion.land} style={riseDelay(140)}>
            <ProductChoices />
          </Box>
          <Box className={motion.land} style={riseDelay(200)}>
            <ProductNotes />
          </Box>
          <ProductReplacementDialog />
        </>
      }
      footer={<ProductAddBar />}
    />
  )
}
