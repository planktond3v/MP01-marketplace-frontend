import { defineStore } from 'pinia'
import productService from '@/services/product.service'

export const useProductStore = defineStore('product', {
  state: () => ({
    items: [],
    current: null,
    meta: { page: 1, limit: 12, total: 0 },
    filters: { search: '', category: '' },
    loading: false,
    error: '',
  }),

  getters: {
    totalPages: (state) => Math.max(1, Math.ceil(state.meta.total / state.meta.limit)),
  },

  actions: {
    async fetchAll(params = {}) {
      this.loading = true
      this.error = ''
      try {
        const query = {
          search: this.filters.search,
          category: this.filters.category,
          page: this.meta.page,
          limit: this.meta.limit,
          ...params,
        }
        const { items, meta } = await productService.list(query)
        this.items = items || []
        if (meta) this.meta = meta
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
      this.error = ''
      try {
        this.current = await productService.get(id)
        return this.current
      } catch (err) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async create(payload) {
      const product = await productService.create(payload)
      await this.fetchAll()
      return product
    },

    async update(id, payload) {
      const product = await productService.update(id, payload)
      await this.fetchAll()
      return product
    },

    async remove(id) {
      await productService.remove(id)
      await this.fetchAll()
    },

    setSearch(search) {
      this.filters.search = search
      this.meta.page = 1
    },
  },
})
