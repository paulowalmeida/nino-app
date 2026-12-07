import { MemoryRouter } from 'react-router'

import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { useOverviewFacade } from '@pages/Overview/facades/useOverviewFacade/useOverviewFacade'

import { SetupChecklist } from './SetupChecklist'
import { setupChecklistMock } from './SetupChecklist.mock'

vi.mock('@pages/Overview/facades/useOverviewFacade/useOverviewFacade')

const renderChecklist = (setupChecklist: typeof setupChecklistMock) => {
  vi.mocked(useOverviewFacade).mockReturnValue({ setupChecklist } as never)

  return render(
    <MemoryRouter>
      <SetupChecklist />
    </MemoryRouter>
  )
}

describe('SetupChecklist', () => {
  it('shows progress and a link only for the pending steps', () => {
    renderChecklist(setupChecklistMock)

    expect(
      screen.getByRole('heading', { name: 'Deixe sua loja pronta para vender' })
    ).toBeInTheDocument()
    expect(screen.getByText('1 de 2 concluídos')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Configurar' })).toHaveLength(1)
  })

  it('disappears once every step is done', () => {
    const { container } = renderChecklist({
      ...setupChecklistMock,
      isComplete: true,
    })

    expect(container).toBeEmptyDOMElement()
  })

  it('waits for the data before showing anything', () => {
    const { container } = renderChecklist({
      ...setupChecklistMock,
      isPending: true,
    })

    expect(container).toBeEmptyDOMElement()
  })
})
