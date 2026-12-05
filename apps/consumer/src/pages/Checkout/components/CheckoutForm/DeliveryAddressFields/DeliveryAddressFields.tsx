import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { Controller, useWatch } from 'react-hook-form'
import { Link, useParams } from 'react-router'

import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { EmptyState } from '@nino/ds/components/EmptyState'
import { FormField } from '@nino/ds/components/FormField'
import { Icon } from '@nino/ds/components/Icon'
import { Input } from '@nino/ds/components/Input'
import { MaskedInput } from '@nino/ds/components/MaskedInput'
import { Text } from '@nino/ds/components/Text'
import { Textarea } from '@nino/ds/components/Textarea'
import { Heading } from '@nino/ds/components/Heading'
import { RadioGroup } from '@nino/ds/components/RadioGroup'
import { Spinner } from '@nino/ds/components/Spinner'
import { maskZipCode } from '@nino/ds/masks'
import type { AddressSearchResult } from '@nino/lib/types/address/address-lookup'
import { useCheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import type { CheckoutFacade } from '@pages/checkout/facades/useCheckoutFacade/useCheckoutFacade'
import { AddressSuggestionList } from '@shared/components/AddressSuggestionList/AddressSuggestionList'
import { useStoreAddressSearch } from '@shared/hooks/useStoreAddressSearch/useStoreAddressSearch'
import { toMovedPinAddress } from '@pages/checkout/utils/moved-pin-address/moved-pin-address'
import type { MapPoint } from '@shared/types/address/map-point'
import { brl } from '@utils/money'

import { AddressConfirmMap } from './AddressConfirmMap/AddressConfirmMap'
import { AddressConfirmMapSkeleton } from './AddressConfirmMap/AddressConfirmMapSkeleton'

import styles from './DeliveryAddressFields.module.css'

/**
 * WHY: espelha a mesma busca de endereço do balcão do manager
 * (DeliveryRecipientFields) — rua+número disparam a busca no Google ao
 * perder o foco, e a tela troca para a lista de sugestões até o cliente
 * confirmar um ponto. Não existe mais busca por CEP; o campo de CEP é só
 * exibição/edição do valor resolvido.
 */
export const DeliveryAddressFields = ({
  checkout,
}: {
  checkout?: CheckoutFacade
}) => {
  const {
    form,
    control,
    register,
    errors,
    zone: quote,
    deliveryDiscount,
    isQuoting,
    isDeliveryQuoteError,
    retryDeliveryQuote,
    isAuthenticated,
    addresses,
    store,
  } = useCheckoutFacade(checkout)
  const { slug: pathSlug } = useParams()
  const accountAddressesHref = `${pathSlug ? `/${pathSlug}` : ''}/conta/enderecos`
  const [isConfirmingAddress, setIsConfirmingAddress] = useState(false)
  const [selectionError, setSelectionError] = useState<string | null>(null)
  const [pickedAddress, setPickedAddress] =
    useState<AddressSearchResult | null>(null)
  const [isUpdatingPinAddress, setIsUpdatingPinAddress] = useState(false)
  const searchedAddress = useRef('')
  const addressBeforePinMoves = useRef<AddressSearchResult | null>(null)
  const pinMoveRequest = useRef(0)
  const autoPickedPlace = useRef<string | null>(null)
  /* WHY: `register` já marca o campo como montado; sem o input na tela
   * (cliente logado) ele nunca desmonta, e o "Informe o bairro" invisível
   * barra o envio do pedido. */
  const guestFields = isAuthenticated
    ? null
    : {
        zipCode: register('guestZipCode'),
        neighborhood: register('guestNeighborhood', {
          required: 'Informe o bairro',
        }),
        complement: register('guestComplement'),
      }
  const guestStreet = useWatch({ control, name: 'guestStreet' }) ?? ''
  const guestNumber = useWatch({ control, name: 'guestNumber' }) ?? ''
  const guestState = useWatch({ control, name: 'guestState' })
  const {
    suggestions,
    isSearching: isSearchingAddress,
    isSearchError: isAddressSearchError,
    retrySearch: retryAddressSearch,
    resolveSelectedAddress,
    isResolvingSelectedAddress,
    resolveAddressAtPoint,
  } = useStoreAddressSearch(
    store?.id,
    guestState || store?.state,
    guestStreet,
    guestNumber,
    isConfirmingAddress && !pickedAddress
  )
  const isLoadingAddresses = isSearchingAddress || isResolvingSelectedAddress
  const hasDeliveryQuote = !!quote && !isQuoting

  /** WHY: editar rua/número/bairro invalida o ponto já resolvido pelo Google.
   * O CEP some junto — ele veio daquele ponto, e mantê-lo faz a cotação de
   * entrega continuar rodando (e tremendo) atrás de um endereço que o
   * cliente já está reescrevendo. Editar o próprio CEP não deve apagar o
   * que acabou de ser digitado nele, só o ponto resolvido. */
  const clearProviderSelection = () => {
    const options = { shouldDirty: true, shouldValidate: true }
    form.setValue('guestProviderId', undefined, options)
    form.setValue('guestLatitude', undefined, options)
    form.setValue('guestLongitude', undefined, options)
  }

  const clearResolvedAddress = () => {
    clearProviderSelection()
    form.setValue('guestZipCode', '', {
      shouldDirty: true,
      shouldValidate: true,
    })
  }

  const handleManualAddressChange = (
    onChange: (event: ChangeEvent<HTMLInputElement>) => void,
    event: ChangeEvent<HTMLInputElement>,
    clearZipCode = false
  ) => {
    void onChange(event)
    if (clearZipCode) clearResolvedAddress()
    else clearProviderSelection()
  }

  const handleStreetChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSelectionError(null)
    form.setValue('guestStreet', event.target.value, {
      shouldDirty: true,
      shouldValidate: true,
    })
    clearResolvedAddress()
  }

  const handleNumberChange = (event: ChangeEvent<HTMLInputElement>) => {
    form.setValue('guestNumber', event.target.value, {
      shouldDirty: true,
      shouldValidate: true,
    })
    clearResolvedAddress()
  }

  const startAddressLookup = () => {
    const street = guestStreet.trim()
    const number = guestNumber.trim()
    if (!street || !number) return

    const typedAddress = `${street}, ${number}`
    if (typedAddress === searchedAddress.current) return

    searchedAddress.current = typedAddress
    setIsConfirmingAddress(true)
  }

  const selectPrediction = async (placeId: string) => {
    setSelectionError(null)
    try {
      const address = await resolveSelectedAddress(placeId)
      setPickedAddress({ ...address, number: address.number || guestNumber })
    } catch {
      setSelectionError('A loja não entrega nesse endereço.')
    }
  }

  /* WHY: um único resultado não é escolha; o cliente vai direto ao mapa
     para conferir o pino. A lista só aparece quando há ambiguidade. */
  const singlePlaceId =
    isConfirmingAddress && !isSearchingAddress && suggestions.length === 1
      ? suggestions[0].placeId
      : null
  useEffect(() => {
    if (!singlePlaceId || autoPickedPlace.current === singlePlaceId) return
    autoPickedPlace.current = singlePlaceId
    void selectPrediction(singlePlaceId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singlePlaceId])

  const cancelPinMove = () => {
    pinMoveRequest.current += 1
    addressBeforePinMoves.current = null
    setIsUpdatingPinAddress(false)
  }

  const movePin = async (
    shownAddress: AddressSearchResult,
    point: MapPoint
  ) => {
    const addressBeforeMove = addressBeforePinMoves.current ?? shownAddress
    addressBeforePinMoves.current = addressBeforeMove
    const requestId = pinMoveRequest.current + 1
    pinMoveRequest.current = requestId
    setSelectionError(null)
    setIsUpdatingPinAddress(true)
    setPickedAddress({ ...shownAddress, ...point })

    try {
      const addressAtPin = await resolveAddressAtPoint(point)
      if (requestId !== pinMoveRequest.current) return
      setPickedAddress(toMovedPinAddress(addressBeforeMove, addressAtPin))
    } catch {
      if (requestId !== pinMoveRequest.current) return
      setPickedAddress(addressBeforeMove)
      setSelectionError(
        'Não foi possível usar esse ponto: sem endereço ou fora da área de entrega.'
      )
    } finally {
      if (requestId === pinMoveRequest.current) cancelPinMove()
    }
  }

  const leaveAddressConfirmation = () => {
    cancelPinMove()
    setPickedAddress(null)
    setIsConfirmingAddress(false)
    autoPickedPlace.current = null
  }

  const confirmPickedAddress = (address: AddressSearchResult) => {
    const options = { shouldDirty: true, shouldValidate: true }
    form.setValue('guestProviderId', address.providerId, options)
    form.setValue('guestZipCode', address.zipCode, options)
    form.setValue('guestStreet', address.street, options)
    form.setValue('guestNumber', address.number, options)
    form.setValue('guestNeighborhood', address.neighborhood, options)
    form.setValue('guestCity', address.city, options)
    form.setValue('guestState', address.state, options)
    form.setValue('guestLatitude', address.latitude, options)
    form.setValue('guestLongitude', address.longitude, options)
    searchedAddress.current = `${address.street}, ${address.number}`
    leaveAddressConfirmation()
  }

  const pickAnotherAddress = () => {
    cancelPinMove()
    setSelectionError(null)
    setPickedAddress(null)
    if (suggestions.length <= 1) setIsConfirmingAddress(false)
  }

  const addressResults = (
    <AddressSuggestionList
      searchedText={`${guestStreet}, ${guestNumber}`}
      suggestions={suggestions}
      isLoading={isLoadingAddresses}
      isError={isAddressSearchError}
      onRetry={() => void retryAddressSearch()}
      onSelect={(placeId) => void selectPrediction(placeId)}
    />
  )

  return (
    <Box className={styles.block}>
      <Heading level={2} size="md" className={styles.blockLabel}>
        Endereço de entrega
      </Heading>

      <FormField error={errors.deliveryZoneId?.message}>
        <Controller
          name="deliveryZoneId"
          control={control}
          rules={{ required: 'Confirme um endereço atendido pela loja' }}
          render={() => (
            <Box
              direction="row"
              align="center"
              gap={2}
              className={`${styles.lookupStatus} ${
                hasDeliveryQuote ? styles.deliveryConfirmed : ''
              }`}
              aria-live="polite"
            >
              <Spinner
                visible={isQuoting}
                label="Calculando a taxa de entrega"
              />
              {isDeliveryQuoteError ? (
                <>
                  <Text as="span" color="danger">
                    Não foi possível calcular a taxa de entrega.
                  </Text>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => void retryDeliveryQuote()}
                  >
                    Tentar novamente
                  </Button>
                </>
              ) : hasDeliveryQuote ? (
                <Text as="span" className={styles.deliveryFee}>
                  {deliveryDiscount > 0
                    ? 'Frete grátis'
                    : `Taxa de entrega · ${brl(quote.fee)}`}
                </Text>
              ) : (
                <Text color="subtle">
                  {isQuoting
                    ? 'Calculando a taxa de entrega…'
                    : 'Informe o endereço para calcular a entrega.'}
                </Text>
              )}
            </Box>
          )}
        />
      </FormField>

      {isAuthenticated && addresses.length === 0 ? (
        <EmptyState
          action={
            <Link to={accountAddressesHref} className={styles.addAddressLink}>
              Cadastrar endereço
            </Link>
          }
        >
          Você ainda não tem endereço salvo. Cadastre um na sua conta para
          receber em casa, ou escolha retirada.
        </EmptyState>
      ) : isAuthenticated ? (
        <FormField error={errors.deliveryAddressId?.message}>
          <Controller
            name="deliveryAddressId"
            control={control}
            rules={{ required: 'Selecione um endereço' }}
            render={({ field }) => (
              <RadioGroup
                aria-label="Endereço de entrega"
                variant="card"
                value={field.value}
                onValueChange={field.onChange}
                options={addresses.map((address) => ({
                  value: address.id,
                  label: `${address.street}, ${address.number}`,
                  description:
                    `${address.neighborhood} · ${address.city}/` +
                    address.state,
                }))}
              />
            )}
          />
        </FormField>
      ) : isConfirmingAddress ? (
        <Box direction="column" gap={2} className={styles.confirm}>
          <Button
            type="button"
            variant="ghost"
            className={styles.confirmBack}
            onClick={leaveAddressConfirmation}
          >
            <Icon name="arrow-left" size="sm" />
            Confirme o endereço
          </Button>
          <Text size="sm" color="muted">
            A taxa sai do ponto escolhido aqui, não do CEP digitado.
          </Text>
          {selectionError && (
            <Text size="sm" color="danger">
              {selectionError}
            </Text>
          )}
          {/* WHY: a busca quase sempre termina no mapa; o carregamento já
              mostra essa forma em vez de uma lista que talvez nem apareça. */}
          {isLoadingAddresses && !pickedAddress ? (
            <Box direction="column" gap={1.5} aria-live="polite">
              <Text size="sm" color="muted">
                Procurando {guestStreet}, {guestNumber}…
              </Text>
              <AddressConfirmMapSkeleton />
            </Box>
          ) : pickedAddress ? (
            <AddressConfirmMap
              address={pickedAddress}
              isUpdatingAddress={isUpdatingPinAddress}
              onPinMove={(point) => void movePin(pickedAddress, point)}
              onConfirm={() => confirmPickedAddress(pickedAddress)}
              onPickAnother={pickAnotherAddress}
            />
          ) : (
            addressResults
          )}
        </Box>
      ) : (
        guestFields && (
          <>
            {selectionError && (
              <Text size="sm" color="danger">
                {selectionError}
              </Text>
            )}

            <Box className={styles.deliveryAddressFieldsRow}>
              <FormField>
                <Input
                  placeholder="Rua, avenida, travessa…"
                  aria-label="Endereço"
                  value={guestStreet}
                  onChange={handleStreetChange}
                  onBlur={startAddressLookup}
                />
              </FormField>
              <FormField>
                <Input
                  placeholder="Nº"
                  aria-label="Número"
                  inputMode="numeric"
                  value={guestNumber}
                  onChange={handleNumberChange}
                  onBlur={startAddressLookup}
                />
              </FormField>
            </Box>

            <Box className={styles.neighborhoodRow}>
              <FormField error={errors.guestNeighborhood?.message}>
                <Input
                  placeholder="Bairro"
                  aria-label="Bairro"
                  autoComplete="address-level3"
                  error={!!errors.guestNeighborhood}
                  {...guestFields.neighborhood}
                  onChange={(event) =>
                    handleManualAddressChange(
                      guestFields.neighborhood.onChange,
                      event,
                      true
                    )
                  }
                />
              </FormField>
              <FormField error={errors.guestZipCode?.message}>
                <MaskedInput
                  {...guestFields.zipCode}
                  mask={maskZipCode}
                  placeholder="CEP"
                  aria-label="CEP"
                  autoComplete="postal-code"
                  inputMode="numeric"
                  onChange={(event) =>
                    handleManualAddressChange(
                      guestFields.zipCode.onChange,
                      event
                    )
                  }
                />
              </FormField>
            </Box>

            <Textarea
              rows={2}
              placeholder="Complemento: apto, bloco ou ponto de referência"
              aria-label="Complemento ou ponto de referência"
              autoComplete="address-line2"
              {...guestFields.complement}
            />
          </>
        )
      )}
    </Box>
  )
}
