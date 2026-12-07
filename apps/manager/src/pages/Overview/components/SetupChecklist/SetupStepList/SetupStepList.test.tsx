import { MemoryRouter } from 'react-router'

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { SetupStepList } from './SetupStepList'
import { setupStepListMock } from './SetupStepList.mock'

describe('SetupStepList', () => {
  it('offers a link only for the pending steps', () => {
    render(
      <MemoryRouter>
        <SetupStepList steps={setupStepListMock} />
      </MemoryRouter>
    )

    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getAllByRole('link', { name: 'Configurar' })).toHaveLength(1)
    expect(
      screen.getByText('Com um produto ativo, sua loja já tem o que vender.')
    ).toBeInTheDocument()
  })
})
