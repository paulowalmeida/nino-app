import type { StoreTheme } from '@shared/types/store/store-theme'

/** A vitrine abre pelo slug da empresa; a unidade vem no caminho (`/centro`). */
export type Store = {
  id: string
  unitKey: string
  customName: string | null
  logoUrl: string | null
  bannerUrl?: string | null
  primaryColor: string | null
  secondaryColor?: string | null
  tertiaryColor?: string | null
  backgroundColor?: string | null
  textColor?: string | null
  cardColor?: string | null
  borderColor?: string | null
  mutedTextColor?: string | null
  theme?: StoreTheme | null
  isPaused: boolean
  timezone: string
  street: string
  number: string
  neighborhood: string
  city: string
  state: string
  status: { name: string }
  company: { name: string }
  /** URL pública estável da empresa. */
  companySlug: string
  units?: Array<{
    id: string
    unitKey: string
    customName: string | null
    neighborhood: string
    city: string
    state: string
    isMain: boolean | null
  }>
}
