import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('@/services/order.service', () => ({
  default: {
    create: vi.fn(),
    list: vi.fn(),
    get: vi.fn(),
    updateStatus: vi.fn(),
  },
}))

import orderService from '@/services/order.service'
import { useOrderStore } from '@/stores/order'

describe('order store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('checkout sets current order', async () => {
    orderService.create.mockResolvedValue({ id: 1, total: 200 })
    const store = useOrderStore()
    const order = await store.checkout([{ product_id: 1, quantity: 2 }])
    expect(order.id).toBe(1)
    expect(store.current.total).toBe(200)
  })

  it('checkout records error', async () => {
    orderService.create.mockRejectedValue(new Error('no stock'))
    const store = useOrderStore()
    await expect(store.checkout([])).rejects.toThrow('no stock')
    expect(store.error).toBe('no stock')
  })

  it('fetchAll populates items', async () => {
    orderService.list.mockResolvedValue([{ id: 1 }, { id: 2 }])
    const store = useOrderStore()
    await store.fetchAll()
    expect(store.items).toHaveLength(2)
  })

  it('fetchOne sets current', async () => {
    orderService.get.mockResolvedValue({ id: 9 })
    const store = useOrderStore()
    await store.fetchOne(9)
    expect(store.current.id).toBe(9)
  })

  it('updateStatus updates the matching item in place', async () => {
    orderService.list.mockResolvedValue([{ id: 1, status: 'pending' }])
    orderService.updateStatus.mockResolvedValue({ id: 1, status: 'paid' })
    const store = useOrderStore()
    await store.fetchAll()
    await store.updateStatus(1, 'paid')
    expect(store.items[0].status).toBe('paid')
  })
})
