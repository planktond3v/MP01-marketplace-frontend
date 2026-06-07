import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock the shared axios instance.
vi.mock('@/services/api', () => {
  const api = {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  }
  return { default: api }
})

import api from '@/services/api'
import authService from '@/services/auth.service'
import productService from '@/services/product.service'
import orderService from '@/services/order.service'

beforeEach(() => vi.clearAllMocks())

describe('authService', () => {
  it('login posts credentials and unwraps data', async () => {
    api.post.mockResolvedValue({ data: { data: { token: 't', user: { id: 1 } } } })
    const res = await authService.login({ email: 'a@b.com', password: 'x' })
    expect(api.post).toHaveBeenCalledWith('/auth/login', { email: 'a@b.com', password: 'x' })
    expect(res.token).toBe('t')
  })

  it('register posts payload', async () => {
    api.post.mockResolvedValue({ data: { data: { token: 't2', user: { id: 2 } } } })
    const res = await authService.register({ name: 'N', email: 'a@b.com', password: 'x' })
    expect(res.user.id).toBe(2)
  })
})

describe('productService', () => {
  it('list returns items and meta', async () => {
    api.get.mockResolvedValue({ data: { data: [{ id: 1 }], meta: { total: 1 } } })
    const { items, meta } = await productService.list({ page: 1 })
    expect(items).toHaveLength(1)
    expect(meta.total).toBe(1)
  })

  it('get fetches single product', async () => {
    api.get.mockResolvedValue({ data: { data: { id: 5 } } })
    const p = await productService.get(5)
    expect(api.get).toHaveBeenCalledWith('/products/5')
    expect(p.id).toBe(5)
  })

  it('create posts payload', async () => {
    api.post.mockResolvedValue({ data: { data: { id: 9 } } })
    const p = await productService.create({ name: 'X' })
    expect(p.id).toBe(9)
  })

  it('update puts payload', async () => {
    api.put.mockResolvedValue({ data: { data: { id: 9, name: 'Y' } } })
    const p = await productService.update(9, { name: 'Y' })
    expect(p.name).toBe('Y')
  })

  it('remove deletes by id', async () => {
    api.delete.mockResolvedValue({ data: { success: true } })
    const r = await productService.remove(9)
    expect(api.delete).toHaveBeenCalledWith('/products/9')
    expect(r.success).toBe(true)
  })
})

describe('orderService', () => {
  it('create posts items', async () => {
    api.post.mockResolvedValue({ data: { data: { id: 1, total: 100 } } })
    const o = await orderService.create([{ product_id: 1, quantity: 2 }])
    expect(api.post).toHaveBeenCalledWith('/orders', { items: [{ product_id: 1, quantity: 2 }] })
    expect(o.total).toBe(100)
  })

  it('list fetches orders', async () => {
    api.get.mockResolvedValue({ data: { data: [{ id: 1 }] } })
    const o = await orderService.list()
    expect(o).toHaveLength(1)
  })

  it('get fetches one order', async () => {
    api.get.mockResolvedValue({ data: { data: { id: 3 } } })
    const o = await orderService.get(3)
    expect(o.id).toBe(3)
  })

  it('updateStatus puts status', async () => {
    api.put.mockResolvedValue({ data: { data: { id: 1, status: 'paid' } } })
    const o = await orderService.updateStatus(1, 'paid')
    expect(api.put).toHaveBeenCalledWith('/orders/1/status', { status: 'paid' })
    expect(o.status).toBe('paid')
  })
})
