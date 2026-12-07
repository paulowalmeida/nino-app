import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps'

import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Text } from '@nino/ds/components/Text'
import type { AddressSearchResult } from '@nino/lib/types/address/address-lookup'

import styles from './StoreFormAddressFields.module.css'

type AddressConfirmMapProps = {
  address: AddressSearchResult
  onConfirm: () => void
  onPickAnother: () => void
}

export const AddressConfirmMap = ({
  address,
  onConfirm,
  onPickAnother,
}: AddressConfirmMapProps) => {
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as
    | string
    | undefined
  const position = { lat: address.latitude, lng: address.longitude }

  return (
    <Box direction="column" gap={3} className={styles.addressConfirmation}>
      <Text size="sm" weight="semibold">
        Confirme a localização da loja
      </Text>
      {mapsApiKey ? (
        <Box
          className={styles.mapFrame}
          role="img"
          aria-label="Mapa do endereço selecionado"
        >
          <APIProvider apiKey={mapsApiKey}>
            <Map
              className={styles.map}
              defaultCenter={position}
              defaultZoom={17}
              disableDefaultUI
              zoomControl
              gestureHandling="cooperative"
            >
              <Marker position={position} />
            </Map>
          </APIProvider>
        </Box>
      ) : null}
      <Text size="sm" color="subtle">
        {address.street}, {address.number || 's/n'} — {address.city} -{' '}
        {address.state}
      </Text>
      <Box direction="row" gap={2} justify="end">
        <Button type="button" variant="outline" onClick={onPickAnother}>
          Escolher outro
        </Button>
        <Button type="button" onClick={onConfirm}>
          Confirmar endereço
        </Button>
      </Box>
    </Box>
  )
}
