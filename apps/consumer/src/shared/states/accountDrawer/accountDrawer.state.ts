import { create } from 'zustand'

import { setAccountDrawerOpen } from './operations/visibility/visibility'

type AccountDrawerState = {
  isOpen: boolean
  setOpen: (open: boolean) => void
}

/** A gaveta da conta é uma só: abre pelo Perfil da barra ou pelo header da conta. */
export const useAccountDrawerStore = create<AccountDrawerState>((set) => ({
  isOpen: false,
  setOpen: (open) => setAccountDrawerOpen(set, open),
}))
