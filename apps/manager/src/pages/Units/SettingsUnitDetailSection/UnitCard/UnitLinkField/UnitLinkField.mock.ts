import type { UnitDetail } from '@shared/types/store/unit-detail'

export const unitLinkFieldBranchMock = {
  id: 'unit-2',
  unitKey: 'centro',
  company: { slug: 'burgao-do-nino' },
  customName: 'Burgão do Nino — Centro',
  neighborhood: 'Centro',
  isMain: false,
  status: { name: 'PENDING' },
} as unknown as UnitDetail

export const unitLinkFieldPublishedMock = {
  ...unitLinkFieldBranchMock,
  status: { name: 'ACTIVE' },
} as unknown as UnitDetail

export const unitLinkFieldMainMock = {
  ...unitLinkFieldPublishedMock,
  isMain: true,
} as unknown as UnitDetail
