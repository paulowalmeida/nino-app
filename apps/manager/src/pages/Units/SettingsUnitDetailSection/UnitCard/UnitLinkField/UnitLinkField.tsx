import { useState } from 'react'

import { Alert } from '@nino/ds/components/Alert'
import { Box } from '@nino/ds/components/Box'
import { Button } from '@nino/ds/components/Button'
import { Input } from '@nino/ds/components/Input'
import { Text } from '@nino/ds/components/Text'
import { toUnitKeyPreview } from '@pages/Units/utils/toUnitKeyPreview/toUnitKeyPreview'
import type { UnitDetail } from '@shared/types/store/unit-detail'
import { unitStoreUrlFor } from '@shared/utils/store-url/store-url'

import styles from './UnitLinkField.module.css'

type UnitLinkFieldProps = {
  unit: UnitDetail
  draftName: string
  draftNeighborhood: string
  isChanging: boolean
  onChangeKey: (unitKey: string) => void
}

const withoutProtocol = (url: string) => {
  const { host, pathname } = new URL(url)
  return `${host}${pathname.replace(/\/$/, '')}`
}

export const UnitLinkField = ({
  unit,
  draftName,
  draftNeighborhood,
  isChanging,
  onChangeKey,
}: UnitLinkFieldProps) => {
  const [editingKey, setEditingKey] = useState<string | null>(null)
  const companySlug = unit.company?.slug
  const isPublished = unit.status?.name === 'ACTIVE'
  const followsName = !unit.isMain && !isPublished && companySlug
  const unitKey = followsName
    ? toUnitKeyPreview(draftName, companySlug, draftNeighborhood)
    : unit.unitKey
  const url = unitStoreUrlFor({ ...unit, unitKey }, window.location.hostname)

  if (!url) return null

  if (editingKey !== null) {
    const base = withoutProtocol(
      unitStoreUrlFor({ ...unit, unitKey: '' }, window.location.hostname) ?? ''
    )
    return (
      <Box direction="column" gap={3} className={styles.unitLinkField}>
        <Box direction="row" gap={1} className={styles.editor}>
          <Text size="sm" color="muted" className={styles.prefix}>
            {base}/
          </Text>
          <Input
            aria-label="Novo endereço da unidade"
            value={editingKey}
            onChange={(event) => setEditingKey(event.target.value)}
          />
        </Box>
        <Alert variant="warning" title="Links antigos param de funcionar">
          Quem salvou ou compartilhou o endereço atual vai cair numa página
          inexistente.
        </Alert>
        <Box direction="row" gap={2}>
          <Button
            size="sm"
            loading={isChanging}
            disabled={!editingKey.trim() || editingKey === unit.unitKey}
            onClick={() => onChangeKey(editingKey.trim())}
          >
            Salvar endereço
          </Button>
          <Button
            size="sm"
            variant="ghost"
            disabled={isChanging}
            onClick={() => setEditingKey(null)}
          >
            Cancelar
          </Button>
        </Box>
      </Box>
    )
  }

  return (
    <Box direction="column" gap={1} className={styles.unitLinkField}>
      <Text size="sm" weight="semibold" className={styles.url}>
        {withoutProtocol(url)}
      </Text>
      <Box direction="row" gap={2} className={styles.meta}>
        <Text size="sm" color="muted">
          {unit.isMain
            ? 'A matriz abre na raiz do link da loja.'
            : isPublished
              ? 'Link desta unidade.'
              : 'O link acompanha o nome até a loja ser publicada.'}
        </Text>
        {isPublished && !unit.isMain && (
          <Button
            size="sm"
            variant="ghost"
            className={styles.change}
            onClick={() => setEditingKey(unit.unitKey ?? '')}
          >
            Alterar endereço
          </Button>
        )}
      </Box>
    </Box>
  )
}
