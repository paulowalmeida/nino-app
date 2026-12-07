import { MemoryRouter } from 'react-router'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { useOverviewFacade } from '@pages/Overview/facades/useOverviewFacade/useOverviewFacade'

import { SetupChecklist } from './SetupChecklist'
import {
  setupChecklistMock,
  setupChecklistUnitMock,
} from './SetupChecklist.mock'

vi.mock('@pages/Overview/facades/useOverviewFacade/useOverviewFacade')

const dismiss = vi.fn()

const renderChecklist = (
  overrides: Partial<typeof setupChecklistMock> = {}
) => {
  vi.mocked(useOverviewFacade).mockReturnValue({
    setupChecklist: { ...setupChecklistMock, dismiss, ...overrides },
    publishStore: { publish: vi.fn(), missingSteps: [], errorMessage: null },
    unit: setupChecklistUnitMock,
  } as unknown as ReturnType<typeof useOverviewFacade>)

  return render(
    <MemoryRouter>
      <SetupChecklist />
    </MemoryRouter>
  )
}

describe('SetupChecklist', () => {
  it('shows the required steps and their progress first', () => {
    renderChecklist()

    expect(
      screen.getByRole('heading', { name: 'Deixe sua loja pronta para vender' })
    ).toBeInTheDocument()
    expect(screen.getByText('1 de 2 concluídos')).toBeInTheDocument()
    expect(screen.queryByText('Convide sua equipe')).not.toBeInTheDocument()
  })

  it('asks to publish once every required step is done', () => {
    renderChecklist({ isReady: true, doneCount: 2 })

    expect(
      screen.getByRole('heading', { name: 'Tudo pronto para abrir' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Publicar loja' })
    ).toBeInTheDocument()
    expect(screen.queryByText('1 de 2 concluídos')).not.toBeInTheDocument()
  })

  it('hands over the store link and the optional steps once live', async () => {
    renderChecklist({ isReady: true, isPublished: true, doneCount: 2 })

    expect(
      screen.getByRole('heading', { name: 'Sua loja está no ar' })
    ).toBeInTheDocument()
    expect(screen.getByDisplayValue(/burgao/)).toBeInTheDocument()
    expect(screen.getByText('Convide sua equipe')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Ocultar' }))
    expect(dismiss).toHaveBeenCalled()
  })

  it('disappears once hidden', () => {
    const { container } = renderChecklist({ isHidden: true })

    expect(container).toBeEmptyDOMElement()
  })

  it('waits for the data before showing anything', () => {
    const { container } = renderChecklist({ isPending: true })

    expect(container).toBeEmptyDOMElement()
  })
})
