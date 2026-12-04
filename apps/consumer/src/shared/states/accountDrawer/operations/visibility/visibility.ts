import type { StoreApi } from 'zustand'

export const setAccountDrawerOpen = (
  set: StoreApi<{ isOpen: boolean }>['setState'],
  open: boolean
) => set({ isOpen: open })
