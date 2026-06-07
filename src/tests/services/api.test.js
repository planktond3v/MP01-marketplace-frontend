import { describe, it, expect, beforeEach } from 'vitest'
import api from '@/services/api'
import { TOKEN_KEY } from '@/utils/constants'

// Exercise the axios instance interceptors directly.
describe('api instance', () => {
  beforeEach(() => localStorage.clear())

  it('creates an instance with a base URL', () => {
    expect(api.defaults.baseURL).toBeTruthy()
  })

  it('request interceptor attaches the bearer token when present', () => {
    localStorage.setItem(TOKEN_KEY, 'my-token')
    const handler = api.interceptors.request.handlers[0].fulfilled
    const cfg = handler({ headers: {} })
    expect(cfg.headers.Authorization).toBe('Bearer my-token')
  })

  it('request interceptor leaves headers untouched without a token', () => {
    const handler = api.interceptors.request.handlers[0].fulfilled
    const cfg = handler({ headers: {} })
    expect(cfg.headers.Authorization).toBeUndefined()
  })

  it('response interceptor passes through successful responses', () => {
    const onFulfilled = api.interceptors.response.handlers[0].fulfilled
    expect(onFulfilled({ data: 1 })).toEqual({ data: 1 })
  })

  it('response interceptor normalizes errors and clears token on 401', async () => {
    localStorage.setItem(TOKEN_KEY, 'x')
    const onRejected = api.interceptors.response.handlers[0].rejected
    await expect(
      onRejected({ response: { status: 401, data: { message: 'unauthorized' } } }),
    ).rejects.toThrow('unauthorized')
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull()
  })

  it('response interceptor falls back to a generic message', async () => {
    const onRejected = api.interceptors.response.handlers[0].rejected
    await expect(onRejected({})).rejects.toThrow('Unexpected error')
  })
})
