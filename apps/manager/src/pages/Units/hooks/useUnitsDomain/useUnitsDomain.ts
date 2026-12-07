import { useNavigate } from 'react-router'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { useSubscription } from '@shared/hooks/account/useSubscription/useSubscription'
import { useCompanyGroups } from '@shared/hooks/session/useCompanyGroups/useCompanyGroups'
import { useCurrentUnit } from '@shared/hooks/session/useCurrentUnit/useCurrentUnit'
import { queryKeys } from '@shared/lib/query-keys/query-keys'
import { UnitService } from '@shared/services/unit/unit.service'
import { useSessionStore } from '@shared/states/session/session.state'
import type { UnitDetail } from '@shared/types/store/unit-detail'
import type { UnitDraft } from '@shared/types/store/unit-draft'

const detailKey = (unitId: string) => [...queryKeys.unit.all(unitId), 'detail']

export const useUnitsDomain = () => {
  const unit = useCurrentUnit()
  const unitId = unit?.unitId ?? null
  const groups = useCompanyGroups()
  const units = groups.flatMap(({ units: list }) => list)
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const { data: subscription, isPending: isLimitPending } = useSubscription()

  const detail = useQuery<UnitDetail>({
    queryKey: detailKey(unitId ?? ''),
    queryFn: () => UnitService.getById(unitId as string),
    enabled: !!unitId,
  })
  const save = useMutation({
    meta: {
      success: 'Dados da unidade salvos',
      errorTitle: 'Os dados da unidade não foram salvos',
    },
    mutationFn: (data: UnitDraft) =>
      UnitService.saveUnit(unitId as string, data),
    onSuccess: (saved) => {
      queryClient.setQueryData(detailKey(unitId ?? ''), saved)
      // A lista de unidades e o seletor do topo vêm da sessão, não desta
      // query de detalhe. Atualiza o espelho local na mesma confirmação.
      useSessionStore.setState(({ memberships }) => ({
        memberships: memberships.map((membership) =>
          membership.unitId === saved.id
            ? {
                ...membership,
                unitName: saved.customName?.trim() || membership.unitName,
              }
            : membership,
        ),
      }))
    },
  })
  const setMain = useMutation({
    meta: {
      success: 'Unidade definida como matriz',
      errorTitle: 'Não deu pra definir a matriz',
    },
    mutationFn: (id: string) => UnitService.setMainUnit(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.unit.all(unitId ?? ''),
      })
    },
  })
  const changeUnitKey = useMutation({
    meta: {
      success: 'Endereço da unidade alterado',
      errorTitle: 'O endereço não foi alterado',
    },
    mutationFn: (unitKey: string) =>
      UnitService.changeUnitKey(unitId as string, unitKey),
    onSuccess: (saved) => {
      queryClient.setQueryData(detailKey(unitId ?? ''), saved)
    },
  })
  const remove = useMutation({
    meta: { success: 'Loja fechada', errorTitle: 'Não deu pra fechar a loja' },
    mutationFn: (id: string) => UnitService.removeUnit(id),
    onSuccess: () => {
      useSessionStore.getState().clear()
      void navigate('/')
    },
  })
  const limit = subscription?.plan.maxUnits ?? null

  return {
    groups,
    detail,
    save,
    setMain,
    changeUnitKey,
    remove,
    limit: {
      limit,
      planName: subscription?.plan.name ?? '',
      isFull: limit !== null && units.length >= limit,
      isPending: isLimitPending,
    },
  }
}
