import { MemoryRouter, Route, Routes } from 'react-router'

import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { usePromotionsFacade } from '@pages/Promotions/facades/usePromotionsFacade/usePromotionsFacade'

import { CampaignTable } from './CampaignTable'
import {
  campaignTableEmptyMock,
  unusedPausedCampaignMock,
  usedActiveCampaignMock,
} from './CampaignTable.mock'

vi.mock('@pages/Promotions/facades/usePromotionsFacade/usePromotionsFacade')

const pause = vi.fn()
const resume = vi.fn()
const end = vi.fn()
const changeSort = vi.fn()

const renderTable = (
  promotions = [usedActiveCampaignMock, unusedPausedCampaignMock]
) =>
  render(
    <MemoryRouter initialEntries={['/promocoes']}>
      <Routes>
        <Route
          path="/promocoes"
          element={
            <CampaignTable
              promotions={promotions}
              emptyMessage={campaignTableEmptyMock}
            />
          }
        />
        <Route path="/promocoes/nova" element={<p>nova campanha</p>} />
        <Route path="/promocoes/:id" element={<p>editar campanha</p>} />
      </Routes>
    </MemoryRouter>
  )

const openActions = async (headline: string) =>
  userEvent.click(
    screen.getByRole('button', {
      name: `Ações de ${headline.replace('R$ ', 'R$\u00a0')}`,
    })
  )

describe(CampaignTable.name, () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(usePromotionsFacade).mockReturnValue({
      pause,
      resume,
      end,
      isEnding: false,
      changingId: null,
      query: { target: 'createdAt', direction: 'desc' },
      changeSort,
    } as unknown as ReturnType<typeof usePromotionsFacade>)
  })

  it('reads each campaign as a sentence with its conditions and usage', () => {
    renderTable()

    const row = screen
      .getByText('Ganhe um brinde acima de R$ 60,00')
      .closest('tr')!
    expect(
      within(row).getByText('ter, 18h–23h · código FRETE · fora do cardápio')
    ).toBeInTheDocument()
    expect(within(row).getByText('12 de 50')).toBeInTheDocument()
    expect(within(row).getByText('Sem data de fim')).toBeInTheDocument()
  })

  it('shows who created each campaign and asks the API to sort a column', async () => {
    renderTable()

    expect(screen.getByText('Ana Souza')).toBeInTheDocument()
    expect(screen.getByText('—')).toBeInTheDocument()
    expect(
      screen.getByRole('columnheader', { name: /Criada em/ })
    ).toHaveAttribute('aria-sort', 'descending')

    await userEvent.click(screen.getByRole('button', { name: 'Usos' }))
    expect(changeSort).toHaveBeenCalledWith('usageCount')
  })

  it('pauses an active campaign and hides edit once it was used', async () => {
    renderTable()

    await openActions('Ganhe um brinde acima de R$ 60,00')

    expect(
      screen.queryByRole('menuitem', { name: 'Editar' })
    ).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('menuitem', { name: 'Pausar' }))
    expect(pause).toHaveBeenCalledWith(usedActiveCampaignMock.id)
  })

  it('only duplicates a paused campaign, straight from the row', async () => {
    renderTable()

    await userEvent.click(
      screen.getByRole('button', {
        name: 'Duplicar Ganhe um brinde acima de R$\u00a080,00',
      })
    )

    expect(resume).not.toHaveBeenCalled()
    expect(screen.getByText('nova campanha')).toBeInTheDocument()
  })

  it('asks before ending a campaign for good', async () => {
    renderTable()

    await openActions('Ganhe um brinde acima de R$ 60,00')
    await userEvent.click(screen.getByRole('menuitem', { name: 'Finalizar' }))
    expect(end).not.toHaveBeenCalled()

    await userEvent.click(
      await screen.findByRole('button', { name: 'Finalizar' })
    )
    expect(end).toHaveBeenCalledWith(
      usedActiveCampaignMock.id,
      expect.anything()
    )
  })

  it('duplicates into a new campaign form', async () => {
    renderTable()

    await openActions('Ganhe um brinde acima de R$ 60,00')
    await userEvent.click(screen.getByRole('menuitem', { name: 'Duplicar' }))

    expect(screen.getByText('nova campanha')).toBeInTheDocument()
  })

  it('explains an empty tab', () => {
    renderTable([])

    expect(screen.getByText(campaignTableEmptyMock)).toBeInTheDocument()
  })

  it('warns when the gift product is unavailable', () => {
    renderTable([
      {
        ...usedActiveCampaignMock,
        type: 'GIFT',
        giftProduct: {
          id: 'product-coke',
          name: 'Coca-Cola Lata',
          price: 6.5,
          isAvailable: false,
        },
      },
    ])

    expect(screen.getByText('Produto indisponível')).toBeInTheDocument()
  })
})
