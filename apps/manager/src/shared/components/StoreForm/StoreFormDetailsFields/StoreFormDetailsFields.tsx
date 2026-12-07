import type {
  Control,
  FieldErrors,
  UseFormRegister,
  UseFormGetValues,
  UseFormSetValue,
} from 'react-hook-form'
import { Controller } from 'react-hook-form'

import { Box } from '@nino/ds/components/Box'
import { FormField } from '@nino/ds/components/FormField'
import { Input } from '@nino/ds/components/Input'
import { Select } from '@nino/ds/components/Select'
import { Text } from '@nino/ds/components/Text'
import type { FirstStoreFormValues } from '@shared/types/store/first-store-form-values'
import { riseDelay } from '@shared/utils/rise-delay/rise-delay'

import motion from '@styles/rise.module.css'
import styles from './StoreFormDetailsFields.module.css'

export type StoreDetailsFieldsProps = {
  register: UseFormRegister<FirstStoreFormValues>
  errors: FieldErrors<FirstStoreFormValues>
  control: Control<FirstStoreFormValues>
  getValues?: UseFormGetValues<FirstStoreFormValues>
  setValue?: UseFormSetValue<FirstStoreFormValues>
  typeOptions: { value: string; label: string }[]
}

export const StoreFormDetailsFields = ({
  register,
  errors,
  control,
  typeOptions,
}: StoreDetailsFieldsProps) => {
  return (
    <Box as="section" direction="column" gap={4}>
      <Text as="p" className={`${motion.rise} ${styles.groupTitle}`}>
        A loja
      </Text>

      <Box className={motion.rise} style={riseDelay(180)}>
        <FormField
          label="Nome da loja"
          helperText="Se houver outra unidade no mesmo bairro, use um nome que a diferencie para o cliente."
          error={errors.customName?.message}
        >
          <Input
            placeholder="Lanchonete do Zé"
            {...register('customName', {
              required: 'Informe o nome da loja',
            })}
          />
        </FormField>
      </Box>

      <Box className={motion.rise} style={riseDelay(220)}>
        <FormField label="Tipo" error={errors.typeId?.message}>
          <Controller
            name="typeId"
            control={control}
            rules={{ required: 'Escolha o tipo da loja' }}
            render={({ field }) => (
              <Select
                options={typeOptions}
                placeholder="Selecione"
                error={!!errors.typeId}
                value={field.value}
                onValueChange={field.onChange}
              />
            )}
          />
        </FormField>
      </Box>
    </Box>
  )
}
