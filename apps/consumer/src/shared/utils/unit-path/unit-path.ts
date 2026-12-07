import { isStoreSubdomain } from '@shared/lib/resolve-slug/resolve-slug'

type UnitLink = { unitKey: string; isMain: boolean | null }

export const unitPath = (companySlug: string, unit: UnitLink): string => {
  const base = isStoreSubdomain() ? '' : `/${companySlug}`
  if (unit.isMain) return base || '/'
  return `${base}/${encodeURIComponent(unit.unitKey)}`
}
