import { defineStore } from 'pinia'
import authService from '@/services/auth.service'
import { TOKEN_KEY, USER_KEY, ROLES } from '@/utils/constants'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY) || '',
    user: JSON.parse(localStorage.getItem(USER_KEY) || 'null'),
    loading: false,
    error: '',
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === ROLES.ADMIN,
    userName: (state) => state.user?.name || 'Guest',
  },

  actions: {
    persist() {
      localStorage.setItem(TOKEN_KEY, this.token)
      localStorage.setItem(USER_KEY, JSON.stringify(this.user))
    },

    async login(credentials) {
      this.loading = true
      this.error = ''
      try {
        const { token, user } = await authService.login(credentials)
        this.token = token
        this.user = user
        this.persist()
        return user
      } catch (err) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async register(payload) {
      this.loading = true
      this.error = ''
      try {
        const { token, user } = await authService.register(payload)
        this.token = token
        this.user = user
        this.persist()
        return user
      } catch (err) {
        this.error = err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.token = ''
      this.user = null
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    },
  },
})
