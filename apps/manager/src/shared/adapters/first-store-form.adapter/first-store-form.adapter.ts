import { onlyDigits } from '@nino/ds/masks'
import type { CreateStoreRequest } from '@shared/types/store/create-store-request'
import type { FirstStoreFormValues } from '@shared/types/store/first-store-form-values'

export const toCreateStoreRequest = (
  data: FirstStoreFormValues
): CreateStoreRequest => ({
  customName: data.customName,
  typeId: data.typeId,
  zipCode: onlyDigits(data.zipCode),
  street: data.street,
  number: data.number,
  complement: data.complement,
  neighborhood: data.neighborhood,
  city: data.city,
  state: data.state,
})
