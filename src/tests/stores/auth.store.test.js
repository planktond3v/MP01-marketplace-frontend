import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('@/services/auth.service', () => ({
  default: {
    login: vi.fn(),
    register: vi.fn(),
  },
}))

import authService from '@/services/auth.service'
import { useAuthStore } from '@/stores/auth'

describe('auth store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('starts unauthenticated', () => {
    const store = useAuthStore()
    expect(store.isAuthenticated).toBe(false)
    expect(store.userName).toBe('Guest')
  })

  it('login stores token and user and persists', async () => {
    authService.login.mockResolvedValue({ token: 'abc', user: { id: 1, name: 'Al', role: 'admin' } })
    const store = useAuthStore()
    await store.login({ email: 'a@b.com', password: 'x' })
    expect(store.isAuthenticated).toBe(true)
    expect(store.isAdmin).toBe(true)
    expect(localStorage.getItem('mp_token')).toBe('abc')
  })

  it('login sets error on failure', async () => {
    authService.login.mockRejectedValue(new Error('bad creds'))
    const store = useAuthStore()
    await expect(store.login({ email: 'a@b.com', password: 'x' })).rejects.toThrow('bad creds')
    expect(store.error).toBe('bad creds')
    expect(store.isAuthenticated).toBe(false)
  })

  it('register authenticates the user', async () => {
    authService.register.mockResolvedValue({ token: 't', user: { id: 2, name: 'New', role: 'customer' } })
    const store = useAuthStore()
    await store.register({ name: 'New', email: 'n@b.com', password: 'x' })
    expect(store.isAuthenticated).toBe(true)
    expect(store.isAdmin).toBe(false)
  })

  it('logout clears state', async () => {
    authService.login.mockResolvedValue({ token: 'abc', user: { id: 1, name: 'Al', role: 'admin' } })
    const store = useAuthStore()
    await store.login({ email: 'a@b.com', password: 'x' })
    store.logout()
    expect(store.isAuthenticated).toBe(false)
    expect(localStorage.getItem('mp_token')).toBeNull()
  })
})
