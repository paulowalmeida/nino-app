import { isStoreSubdomain } from '@shared/lib/resolve-slug/resolve-slug'

type UnitLink = { unitKey: string }

export const unitPath = (companySlug: string, unit: UnitLink): string => {
  const base = isStoreSubdomain() ? '' : `/${companySlug}`
  return `${base}/${encodeURIComponent(unit.unitKey)}`
}
