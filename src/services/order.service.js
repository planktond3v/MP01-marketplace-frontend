import api from './api'

// Order API calls.
export const orderService = {
  async create(items) {
    const { data } = await api.post('/orders', { items })
    return data.data
  },

  async list() {
    const { data } = await api.get('/orders')
    return data.data
  },

  async get(id) {
    const { data } = await api.get(`/orders/${id}`)
    return data.data
  },

  async updateStatus(id, status) {
    const { data } = await api.put(`/orders/${id}/status`, { status })
    return data.data
  },
}

export default orderService
