export type UnitDetail = {
  id: string
  unitKey?: string
  /** Compatibilidade de respostas antigas; não é usado como URL pública. */
  slug?: string
  company?: { slug: string }
  customName?: string
  timezone: string
  primaryColor?: string
  secondaryColor?: string
  tertiaryColor?: string
  backgroundColor?: string
  textColor?: string
  cardColor?: string
  borderColor?: string
  mutedTextColor?: string
  logoUrl?: string | null
  bannerUrl?: string | null
  loadingType: 'MASCOT' | 'SPINNER' | 'DOTS'
  zipCode: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
  deliveryCities: DeliveryCity[]
  isMain: boolean
  status?: { name: string }
  requiresCustomName?: boolean
}
import type { DeliveryCity } from './delivery-city'
