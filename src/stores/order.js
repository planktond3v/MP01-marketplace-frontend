import { defineStore } from 'pinia'
import orderService from '@/services/order.service'

export const useOrderStore = defineStore('order', {
  state: () => ({
    items: [],
    current: null,
    loading: false,
    error: '',
  }),

  actions: {
    async checkout(orderItems) {
      this.loading = true
      this.error = ''
      try {
        this.current = await orderService.create(orderItems)
        return this.current
      } catch (err) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async fetchAll() {
      this.loading = true
      this.error = ''
      try {
        this.items = await orderService.list()
        return this.items
      } catch (err) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async fetchOne(id) {
      this.loading = true
      try {
        this.current = await orderService.get(id)
        return this.current
      } finally {
        this.loading = false
      }
    },

    async updateStatus(id, status) {
      const updated = await orderService.updateStatus(id, status)
      const idx = this.items.findIndex((o) => o.id === id)
      if (idx !== -1) this.items[idx] = updated
      return updated
    },
  },
})
