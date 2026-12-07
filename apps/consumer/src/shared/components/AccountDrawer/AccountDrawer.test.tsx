import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

import { useConsumerSession } from '@shared/hooks/useConsumerSession/useConsumerSession'
import { useLogout } from '@shared/hooks/useLogout/useLogout'
import { useStoreTint } from '@shared/hooks/useStoreTint/useStoreTint'
import { AccountDrawer } from './AccountDrawer'
import { accountDrawerMock } from './AccountDrawer.mock'

vi.mock('@shared/hooks/useConsumerSession/useConsumerSession')
vi.mock('@shared/hooks/useLogout/useLogout')
vi.mock('@shared/hooks/useStoreTint/useStoreTint')

const renderDrawer = () =>
  render(
    <MemoryRouter initialEntries={['/loja']}>
      <AccountDrawer open onOpenChange={vi.fn()} base="/loja" />
    </MemoryRouter>
  )

describe('AccountDrawer', () => {
  it('lists the same account destinations as the desktop menu, in order', async () => {
    vi.mocked(useConsumerSession).mockReturnValue({
      consumer: accountDrawerMock.consumer,
    } as never)
    vi.mocked(useLogout).mockReturnValue({ mutate: vi.fn() } as never)
    vi.mocked(useStoreTint).mockReturnValue('#123456')

    renderDrawer()

    const labels = within(
      await screen.findByRole('navigation', { name: 'Seções da conta' })
    )
      .getAllByRole('button')
      .map((button) => button.textContent)

    expect(labels).toEqual([
      'Pedidos',
      'Endereços',
      'Cartões',
      'Meus dados',
      'Notas fiscaisem breve',
    ])
  })
})
