import { renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { useBornClosed } from './useBornClosed'

describe('useBornClosed', () => {
  it('opens only after the first frame', async () => {
    const renders: boolean[] = []
    renderHook(() => {
      const open = useBornClosed(true)
      renders.push(open)
      return open
    })

    expect(renders[0]).toBe(false)
    await waitFor(() => expect(renders.at(-1)).toBe(true))
  })

  it('stays closed when asked closed', () => {
    const { result } = renderHook(() => useBornClosed(false))

    expect(result.current).toBe(false)
  })
})
