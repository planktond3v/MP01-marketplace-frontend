import api from './api'

// Product API calls.
export const productService = {
  async list(params = {}) {
    const { data } = await api.get('/products', { params })
    return { items: data.data, meta: data.meta }
  },

  async get(id) {
    const { data } = await api.get(`/products/${id}`)
    return data.data
  },

  async create(payload) {
    const { data } = await api.post('/products', payload)
    return data.data
  },

  async update(id, payload) {
    const { data } = await api.put(`/products/${id}`, payload)
    return data.data
  },

  async remove(id) {
    const { data } = await api.delete(`/products/${id}`)
    return data
  },
}

export default productService
