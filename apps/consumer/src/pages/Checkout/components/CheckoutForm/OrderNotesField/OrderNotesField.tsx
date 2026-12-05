import { FormField } from '@nino/ds/components/FormField'
import { Textarea } from '@nino/ds/components/Textarea'
import { useCheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import type { CheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'

const ORDER_NOTES_LIMIT = 140

export const OrderNotesField = ({
  checkout,
}: {
  checkout?: CheckoutFacade
}) => {
  const { register, errors } = useCheckoutFacade(checkout)

  return (
    <FormField
      label="Observação para a loja"
      helperText={`Opcional · até ${ORDER_NOTES_LIMIT} caracteres`}
      error={errors?.notes?.message}
    >
      <Textarea
        rows={3}
        placeholder="Portaria, ponto de referência, interfone…"
        aria-label="Observação para a loja"
        maxLength={ORDER_NOTES_LIMIT}
        {...register('notes', {
          maxLength: {
            value: ORDER_NOTES_LIMIT,
            message: `Use até ${ORDER_NOTES_LIMIT} caracteres`,
          },
        })}
      />
    </FormField>
  )
}
