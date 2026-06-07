import axios from 'axios'
import { TOKEN_KEY } from '@/utils/constants'

// Central axios instance. Base URL comes from env; defaults to the dev proxy.
const api = axios.create({
  baseURL: import.meta.env?.VITE_API_BASE_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Attach the JWT to every request when present.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Normalize errors and auto-logout on 401.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY)
    }
    const message =
      error.response?.data?.message || error.message || 'Unexpected error'
    return Promise.reject(new Error(message))
  },
)

export default api
