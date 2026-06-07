import api from './api'

// Auth API calls. Each returns the `data` payload from the response envelope.
export const authService = {
  async login(credentials) {
    const { data } = await api.post('/auth/login', credentials)
    return data.data
  },

  async register(payload) {
    const { data } = await api.post('/auth/register', payload)
    return data.data
  },
}

export default authService
