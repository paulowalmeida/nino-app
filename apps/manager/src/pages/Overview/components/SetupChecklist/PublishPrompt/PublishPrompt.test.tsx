import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { useOverviewFacade } from '@pages/Overview/facades/useOverviewFacade/useOverviewFacade'

import { PublishPrompt } from './PublishPrompt'
import {
  publishPromptMissingMock,
  publishPromptMock,
} from './PublishPrompt.mock'

vi.mock('@pages/Overview/facades/useOverviewFacade/useOverviewFacade')

const publish = vi.fn()

const renderPrompt = (
  state: typeof publishPromptMock | typeof publishPromptMissingMock
) => {
  vi.mocked(useOverviewFacade).mockReturnValue({
    publishStore: { ...state, publish },
  } as unknown as ReturnType<typeof useOverviewFacade>)

  return render(<PublishPrompt />)
}

describe('PublishPrompt', () => {
  it('publishes the store on request', async () => {
    renderPrompt(publishPromptMock)

    await userEvent.click(screen.getByRole('button', { name: 'Publicar loja' }))

    expect(publish).toHaveBeenCalled()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('lists what the API still misses', () => {
    renderPrompt(publishPromptMissingMock)

    expect(
      screen.getByText('Ainda falta antes de publicar')
    ).toBeInTheDocument()
    expect(screen.getByText('Cadastre o primeiro produto')).toBeInTheDocument()
  })
})
