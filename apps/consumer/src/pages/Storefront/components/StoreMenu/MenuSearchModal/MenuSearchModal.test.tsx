import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useStorefrontFacade } from '@pages/Storefront/facades/useStorefrontFacade/useStorefrontFacade'

import { MenuSearchModal } from './MenuSearchModal'
import { menuSearchModalMock } from './MenuSearchModal.mock'

vi.mock('@shared/hooks/useStoreTint/useStoreTint', () => ({
  useStoreTint: () => undefined,
}))
vi.mock(
  '@pages/Storefront/facades/useStorefrontFacade/useStorefrontFacade',
  () => ({ useStorefrontFacade: vi.fn() })
)

const setSearchOpen = vi.fn()
const setSearch = vi.fn()
const openProduct = vi.fn()

const mockFacade = (overrides = {}) =>
  vi.mocked(useStorefrontFacade).mockReturnValue({
    isSearchOpen: true,
    setSearchOpen,
    search: '',
    setSearch,
    searchResults: [],
    hasSearchQuery: false,
    sections: menuSearchModalMock.sections,
    store: undefined,
    hours: [],
    isHoursPending: false,
    quantityByProduct: {},
    addFromMenu: vi.fn(),
    openProduct,
    isDesktop: false,
    ...overrides,
  } as never)

describe('MenuSearchModal', () => {
  beforeEach(() => vi.clearAllMocks())

  it('suggests categories before anything is typed', async () => {
    mockFacade()
    render(<MenuSearchModal />)
    fireEvent.click(await screen.findByRole('button', { name: 'Lanches' }))
    expect(setSearch).toHaveBeenCalledWith('Lanches')
  })

  it('offers to clear when nothing matches', async () => {
    mockFacade({ search: 'xyz', hasSearchQuery: true })
    render(<MenuSearchModal />)
    expect(
      await screen.findByText('Nenhum item encontrado')
    ).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Limpar busca' }))
    expect(setSearch).toHaveBeenCalledWith('')
  })

  it('opens the first result on Enter and closes the search', async () => {
    mockFacade({
      search: 'pao',
      hasSearchQuery: true,
      searchResults: [
        { item: menuSearchModalMock.item, categoryName: 'Lanches' },
      ],
    })
    render(<MenuSearchModal />)
    fireEvent.keyDown(await screen.findByRole('searchbox'), { key: 'Enter' })
    expect(setSearchOpen).toHaveBeenCalledWith(false)
    expect(openProduct).toHaveBeenCalledWith(menuSearchModalMock.item)
  })
})
