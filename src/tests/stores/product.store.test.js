import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('@/services/product.service', () => ({
  default: {
    list: vi.fn(),
    get: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

import productService from '@/services/product.service'
import { useProductStore } from '@/stores/product'

describe('product store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('fetchAll populates items and meta', async () => {
    productService.list.mockResolvedValue({ items: [{ id: 1 }], meta: { page: 1, limit: 12, total: 1 } })
    const store = useProductStore()
    await store.fetchAll()
    expect(store.items).toHaveLength(1)
    expect(store.meta.total).toBe(1)
  })

  it('computes totalPages', async () => {
    productService.list.mockResolvedValue({ items: [], meta: { page: 1, limit: 10, total: 25 } })
    const store = useProductStore()
    await store.fetchAll()
    expect(store.totalPages).toBe(3)
  })

  it('fetchOne sets current', async () => {
    productService.get.mockResolvedValue({ id: 7, name: 'X' })
    const store = useProductStore()
    await store.fetchOne(7)
    expect(store.current.id).toBe(7)
  })

  it('setSearch updates filter and resets page', () => {
    const store = useProductStore()
    store.meta.page = 5
    store.setSearch('shoes')
    expect(store.filters.search).toBe('shoes')
    expect(store.meta.page).toBe(1)
  })

  it('create refreshes list', async () => {
    productService.create.mockResolvedValue({ id: 2 })
    productService.list.mockResolvedValue({ items: [{ id: 2 }], meta: { total: 1 } })
    const store = useProductStore()
    const p = await store.create({ name: 'New' })
    expect(p.id).toBe(2)
    expect(productService.list).toHaveBeenCalled()
  })

  it('captures errors', async () => {
    productService.list.mockRejectedValue(new Error('boom'))
    const store = useProductStore()
    await expect(store.fetchAll()).rejects.toThrow('boom')
    expect(store.error).toBe('boom')
  })
})
