import { defineStore } from 'pinia'

const STORAGE_KEY = 'mp_cart'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'),
  }),

  getters: {
    count: (state) => state.items.reduce((sum, i) => sum + i.quantity, 0),
    total: (state) => state.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    isEmpty: (state) => state.items.length === 0,
  },

  actions: {
    persist() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },

    add(product, quantity = 1) {
      const existing = this.items.find((i) => i.product_id === product.id)
      if (existing) {
        existing.quantity += quantity
      } else {
        this.items.push({
          product_id: product.id,
          name: product.name,
          price: product.price,
          image_url: product.image_url,
          stock: product.stock,
          quantity,
        })
      }
      this.persist()
    },

    updateQuantity(productId, quantity) {
      const item = this.items.find((i) => i.product_id === productId)
      if (!item) return
      item.quantity = Math.max(1, quantity)
      this.persist()
    },

    remove(productId) {
      this.items = this.items.filter((i) => i.product_id !== productId)
      this.persist()
    },

    clear() {
      this.items = []
      this.persist()
    },

    // Shape items for the order API.
    toOrderItems() {
      return this.items.map((i) => ({ product_id: i.product_id, quantity: i.quantity }))
    },
  },
})
