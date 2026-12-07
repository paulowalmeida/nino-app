import { Alert } from '@nino/ds/components/Alert'
import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { FormField } from '@nino/ds/components/FormField'
import { Header } from '@nino/ds/components/Header'
import { Input } from '@nino/ds/components/Input'
import { Text } from '@nino/ds/components/Text'
import { useRegisterFacade } from '@pages/Register/facades/useRegisterFacade/useRegisterFacade'
import { toStoreSlug } from '@shared/adapters/store-slug.adapter/store-slug.adapter'
import { RiseIn } from '@shared/components/RiseIn/RiseIn'
import { StoreFormAddressFields } from '@shared/components/StoreForm/StoreFormAddressFields/StoreFormAddressFields'

import styles from './UnitStep.module.css'

export const UnitStep = () => {
  const {
    account,
    company,
    goToCompanyStep,
    unitForm: {
      register,
      control,
      submit,
      setValue,
      fillSlugFromName,
      formState: { errors, isSubmitting },
    },
  } = useRegisterFacade()

  if (!account || !company) return null

  return (
    <Box direction="column">
      <RiseIn as="header">
        <Header
          level={1}
          size="2xl"
          align="center"
          title="Abra sua unidade"
          description="O endereço que seus clientes vão encontrar"
        />
      </RiseIn>

      <Box
        as="form"
        direction="column"
        gap={4}
        mt={12}
        onSubmit={submit}
        className={styles.unitStepForm}
      >
        <RiseIn delay={120} className={styles.identityField}>
          <FormField
            label="Nome da unidade"
            helperText="Se houver outra unidade no mesmo bairro, use um nome que a diferencie para o cliente."
            error={errors.customName?.message}
          >
            <Input
              placeholder="Lanchonete do Zé"
              autoComplete="off"
              {...register('customName', {
                required: 'Informe o nome da unidade',
                onBlur: fillSlugFromName,
              })}
            />
          </FormField>
        </RiseIn>

        <RiseIn delay={180} className={styles.identityField}>
          <FormField label="Endereço público" error={errors.slug?.message}>
            <Box gap={1.5} align="center" direction="row">
              <Input
                placeholder="lanchonete-do-ze"
                autoComplete="off"
                {...register('slug', {
                  required: 'Informe o endereço público',
                  setValueAs: toStoreSlug,
                })}
              />
              <Text as="span" className={styles.slugPrefix}>
                .dev.nino.delivery
              </Text>
            </Box>
          </FormField>
        </RiseIn>

        <Box mt={2} className={styles.addressGroup}>
          <StoreFormAddressFields
            register={register}
            errors={errors}
            control={control}
            setValue={setValue}
          />
        </Box>

        {errors.root && (
          <Alert variant="error" className={styles.formFeedback}>
            {errors.root.message}
          </Alert>
        )}

        <RiseIn delay={300} className={styles.unitStepActions}>
          <Box direction="row" justify="end" gap={2}>
            <Button
              type="button"
              variant="ghost"
              onClick={goToCompanyStep}
              disabled={isSubmitting}
            >
              Voltar
            </Button>
            <Button
              type="submit"
              loading={isSubmitting}
              loadingIndicator="dots"
            >
              Concluir
            </Button>
          </Box>
        </RiseIn>
      </Box>
    </Box>
  )
}
