import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import type { UnitDetail } from '@shared/types/store/unit-detail'

import { UnitLinkField } from './UnitLinkField'
import {
  unitLinkFieldBranchMock,
  unitLinkFieldMainMock,
  unitLinkFieldPublishedMock,
} from './UnitLinkField.mock'

const onChangeKey = vi.fn()

const renderField = (unit: UnitDetail, draftName = unit.customName ?? '') =>
  render(
    <UnitLinkField
      unit={unit}
      draftName={draftName}
      draftNeighborhood={unit.neighborhood}
      isChanging={false}
      onChangeKey={onChangeKey}
    />
  )

describe('UnitLinkField', () => {
  it('follows the name while the store is not published', () => {
    renderField(unitLinkFieldBranchMock, 'Shopping Boulevard')

    expect(
      screen.getByText('localhost:3002/burgao-do-nino/shopping-boulevard')
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Alterar endereço' })
    ).not.toBeInTheDocument()
  })

  it('names the main unit in the link too', () => {
    renderField(unitLinkFieldMainMock)

    expect(
      screen.getByText('localhost:3002/burgao-do-nino/centro')
    ).toBeInTheDocument()
  })

  it('changes a published address only on request, with a warning', async () => {
    renderField(unitLinkFieldPublishedMock, 'Outro nome')

    expect(
      screen.getByText('localhost:3002/burgao-do-nino/centro')
    ).toBeInTheDocument()

    await userEvent.click(
      screen.getByRole('button', { name: 'Alterar endereço' })
    )
    const input = screen.getByRole('textbox', {
      name: 'Novo endereço da unidade',
    })
    await userEvent.clear(input)
    await userEvent.type(input, 'boulevard')

    expect(
      screen.getByText('Links antigos param de funcionar')
    ).toBeInTheDocument()

    await userEvent.click(
      screen.getByRole('button', { name: 'Salvar endereço' })
    )

    expect(onChangeKey).toHaveBeenCalledWith('boulevard')
  })
})
