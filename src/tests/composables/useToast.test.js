import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useToast } from '@/composables/useToast'

describe('useToast', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    // Drain any toasts left from previous tests.
    const { toasts, dismiss } = useToast()
    ;[...toasts].forEach((t) => dismiss(t.id))
  })

  it('pushes and auto-dismisses a toast', () => {
    const toast = useToast()
    toast.success('done')
    expect(toast.toasts.length).toBe(1)
    vi.advanceTimersByTime(3000)
    expect(toast.toasts.length).toBe(0)
  })

  it('supports error and info helpers', () => {
    const toast = useToast()
    toast.error('bad')
    toast.info('fyi')
    expect(toast.toasts.map((t) => t.type)).toEqual(['error', 'info'])
  })

  it('dismiss removes a specific toast', () => {
    const toast = useToast()
    const id = toast.success('keep me', undefined)
    toast.dismiss(id)
    expect(toast.toasts.find((t) => t.id === id)).toBeUndefined()
  })
})
