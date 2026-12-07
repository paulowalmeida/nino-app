export type FirstStoreFormValues = {
  customName: string
  /** Compatibilidade de rascunhos antigos; não é enviado à API. */
  slug?: string
  typeId: string
  zipCode: string
  street: string
  number: string
  complement: string
  neighborhood: string
  city: string
  state: string
}
