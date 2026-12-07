export type Company = {
  id: string
  cnpj: string
  name: string
  legalName?: string
  stateRegistration?: string
  zipCode?: string
  street?: string
  number?: string
  complement?: string
  neighborhood?: string
  city?: string
  state?: string
  /** Link público único, ancorado na unidade matriz. */
  storeSlug?: string | null
}
