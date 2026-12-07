import { describe, expect, it } from 'vitest'

import { unitLocationLabel } from './unit-location'

describe('unitLocationLabel', () => {
  const centro = {
    slug: 'centro',
    customName: 'Centro',
    neighborhood: 'Centro',
    city: 'Ananindeua',
    state: 'PA',
  }

  it('omite UF quando todas as unidades são do mesmo estado', () => {
    expect(
      unitLocationLabel(
        [centro, { ...centro, slug: 'marco', neighborhood: 'Marco', city: 'Belém' }],
        centro,
      ),
    ).toBe('Centro · Ananindeua')
  })

  it('omite cidade e UF quando todas as unidades são da mesma cidade', () => {
    expect(
      unitLocationLabel(
        [centro, { ...centro, slug: 'coqueiro', neighborhood: 'Coqueiro' }],
        centro,
      ),
    ).toBe('Centro')
  })

  it('usa o nome escolhido quando bairro, cidade e UF se repetem', () => {
    const ruaDeTras = {
      ...centro,
      slug: 'centro-2',
      customName: 'Rua de trás',
    }
    expect(
      unitLocationLabel([centro, ruaDeTras], ruaDeTras),
    ).toBe('Rua de trás')
  })

  it('inclui UF quando há unidades em estados distintos', () => {
    expect(
      unitLocationLabel(
        [centro, { ...centro, slug: 'sp', city: 'São Paulo', state: 'SP' }],
        centro,
      ),
    ).toBe('Centro · Ananindeua · PA')
  })
})
