import type { JSX } from 'react'
import { useState } from 'react'

import { Box } from '@nino/ds/components/Box'
import { toCatalogDraft } from '@pages/Units/adapters/toCatalogDraft/toCatalogDraft'
import { toHomeDraft } from '@pages/Units/adapters/toHomeDraft/toHomeDraft'
import { toThemeColors } from '@pages/Units/adapters/toThemeColors/toThemeColors'
import { toTrackingDraft } from '@pages/Units/adapters/toTrackingDraft/toTrackingDraft'
import { toUnitDraft } from '@pages/Units/adapters/toUnitDraft/toUnitDraft'
import { toUnitThemeDraft } from '@pages/Units/adapters/toUnitThemeDraft/toUnitThemeDraft'
import { DEFAULT_CATALOG_DRAFT } from '@pages/Units/constants/catalog.constants'
import { DEFAULT_HOME_DRAFT } from '@pages/Units/constants/home.constants'
import { STUDIO_GROUPS } from '@pages/Units/constants/studio.constants'
import { EMPTY_TRACKING_DRAFT } from '@pages/Units/constants/tracking.constants'
import { EMPTY_UNIT_DRAFT } from '@pages/Units/constants/unit.constants'
import { useUnitsFacade } from '@pages/Units/facades/useUnitsFacade/useUnitsFacade'
import type { CatalogDraft } from '@pages/Units/types/CatalogDraft.type'
import type { HomeDraft } from '@pages/Units/types/HomeDraft.type'
import type { PreviewDevice } from '@pages/Units/types/PreviewDevice.type'
import type { StudioGroup } from '@pages/Units/types/StudioGroup.type'
import type { TrackingDraft } from '@pages/Units/types/TrackingDraft.type'
import type { UnitTheme } from '@pages/Units/types/UnitTheme.type'
import type { UnitDetail } from '@shared/types/store/unit-detail'
import type { UnitDraft } from '@shared/types/store/unit-draft'
import { storeUrlFor } from '@shared/utils/store-url/store-url'

import { PersonalizeHeader } from '../PersonalizeHeader/PersonalizeHeader'
import { BrandAssets } from './BrandAssets/BrandAssets'
import { BrandCatalog } from './BrandCatalog/BrandCatalog'
import { BrandHistory } from './BrandHistory/BrandHistory'
import { BrandHome } from './BrandHome/BrandHome'
import { BrandLoading } from './BrandLoading/BrandLoading'
import { BrandPalette } from './BrandPalette/BrandPalette'
import { BrandThemes } from './BrandThemes/BrandThemes'
import { BrandTracking } from './BrandTracking/BrandTracking'
import { StorefrontPreview } from './StorefrontPreview/StorefrontPreview'
import { StudioNav } from './StudioNav/StudioNav'
import { StudioToolbar } from './StudioToolbar/StudioToolbar'

import styles from './PersonalizeStudio.module.css'

export const PersonalizeStudio = () => {
  const { units, theme } = useUnitsFacade()
  const unit = units.detail.data
  const editor = theme.editor.data
  const { mutate: saveDraft, isPending: isSaving } = theme.saveDraft
  const { mutate: publish, isPending: isPublishing } = theme.publish

  const [group, setGroup] = useState<StudioGroup['id']>('themes')
  const [draft, setDraft] = useState<UnitDraft>(EMPTY_UNIT_DRAFT)
  const [tracking, setTracking] = useState<TrackingDraft>(EMPTY_TRACKING_DRAFT)
  const [catalog, setCatalog] = useState<CatalogDraft>(DEFAULT_CATALOG_DRAFT)
  const [home, setHome] = useState<HomeDraft>(DEFAULT_HOME_DRAFT)
  const [device, setDevice] = useState<PreviewDevice>('mobile')
  const [seed, setSeed] = useState<UnitDetail | undefined>(undefined)
  const [isDirty, setDirty] = useState(false)

  const storedConfig = editor?.draft?.config ?? editor?.published?.config
  const storeUrl = unit?.company?.slug
    ? storeUrlFor(unit.company.slug, window.location.hostname)
    : undefined

  const seedDraft = (detail: UnitDetail) =>
    storedConfig
      ? {
          ...toUnitDraft(detail),
          ...toThemeColors(storedConfig),
          bannerUrl: storedConfig.brand.bannerUrl,
          bannerCrops: storedConfig.brand.bannerCrops,
          bannerVariants: storedConfig.brand.bannerVariants,
        }
      : toUnitDraft(detail)

  const seedTracking = () =>
    storedConfig ? toTrackingDraft(storedConfig) : EMPTY_TRACKING_DRAFT

  const seedCatalog = () =>
    storedConfig ? toCatalogDraft(storedConfig) : DEFAULT_CATALOG_DRAFT

  const seedHome = () =>
    storedConfig ? toHomeDraft(storedConfig) : DEFAULT_HOME_DRAFT

  if (unit && unit !== seed) {
    setSeed(unit)
    setDraft(seedDraft(unit))
    setTracking(seedTracking())
    setCatalog(seedCatalog())
    setHome(seedHome())
    setDirty(false)
  }

  const change = (patch: Partial<UnitDraft>) => {
    setDraft((current) => ({ ...current, ...patch }))
    setDirty(true)
  }

  const changeTracking = (patch: Partial<TrackingDraft>) => {
    setTracking((current) => ({ ...current, ...patch }))
    setDirty(true)
  }

  const changeCatalog = (patch: Partial<CatalogDraft>) => {
    setCatalog((current) => ({ ...current, ...patch }))
    setDirty(true)
  }

  const changeHome = (patch: Partial<HomeDraft>) => {
    setHome((current) => ({ ...current, ...patch }))
    setDirty(true)
  }

  const resetLayout = () => {
    setHome(DEFAULT_HOME_DRAFT)
    setCatalog(DEFAULT_CATALOG_DRAFT)
    setDirty(true)
  }

  const loadVersion = (version: UnitTheme) => {
    if (!unit) return

    setDraft(toUnitThemeDraft(unit, version))
    setTracking(toTrackingDraft(version.config))
    setCatalog(toCatalogDraft(version.config))
    setHome(toHomeDraft(version.config))
    setDirty(true)
  }

  const discard = () => {
    setDraft(seed ? seedDraft(seed) : EMPTY_UNIT_DRAFT)
    setTracking(seedTracking())
    setCatalog(seedCatalog())
    setHome(seedHome())
    setDirty(false)
  }

  const panels: Record<StudioGroup['id'], JSX.Element> = {
    themes: <BrandThemes colors={draft} onApply={change} />,
    colors: <BrandPalette colors={draft} onChange={change} />,
    assets: (
      <BrandAssets
        hasLogo={!!(draft.logoUrl || draft.logoFile)}
        hasBanner={!!(draft.bannerUrl || draft.bannerFile)}
        bannerCrops={draft.bannerCrops}
        bannerVariants={draft.bannerVariants}
        onChange={change}
      />
    ),
    home: (
      <BrandHome
        home={home}
        onChange={changeHome}
        onResetLayout={resetLayout}
      />
    ),
    catalog: <BrandCatalog catalog={catalog} onChange={changeCatalog} />,
    loading: (
      <BrandLoading
        value={draft.loadingType}
        colors={draft}
        onValueChange={(loadingType) => change({ loadingType })}
      />
    ),
    tracking: <BrandTracking tracking={tracking} onChange={changeTracking} />,
    versions: <BrandHistory onLoadVersion={loadVersion} />,
  }

  return (
    <>
      <PersonalizeHeader
        storeUrl={storeUrl}
        actions={
          <StudioToolbar
            device={device}
            onDeviceChange={setDevice}
            publishedVersion={editor?.published?.version ?? null}
            isDirty={isDirty}
            hasUnpublishedDraft={!!editor?.draft}
            isSaving={isSaving}
            isPublishing={isPublishing}
            onSave={() => saveDraft({ draft, unit, tracking, catalog, home })}
            onPublish={() => publish({ draft, unit, tracking, catalog, home })}
            onDiscard={discard}
          />
        }
      />

      <Box className={`${styles.studio} ${styles[device]}`}>
        <Box className={styles.dock}>
          <StorefrontPreview
            storeName={draft.customName || unit?.customName || ''}
            colors={draft}
            device={device}
            logoUrl={draft.logoUrl}
            bannerUrl={draft.bannerUrl}
            bannerCrops={draft.bannerCrops}
            bannerVariants={draft.bannerVariants}
            logoFile={draft.logoFile}
            bannerFile={draft.bannerFile}
            bannerVariantFiles={draft.bannerVariantFiles}
            catalog={catalog}
            home={home}
          />
        </Box>

        <Box className={styles.personalizeStudioPanel}>
          <StudioNav
            groups={STUDIO_GROUPS}
            selected={group}
            onSelect={setGroup}
          />
          {panels[group]}
        </Box>
      </Box>
    </>
  )
}
