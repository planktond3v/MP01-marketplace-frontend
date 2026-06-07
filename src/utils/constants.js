// Application-wide constants.

export const ORDER_STATUSES = ['pending', 'paid', 'shipped', 'completed', 'cancelled']

export const STATUS_STYLES = {
  pending: 'bg-yellow-100 text-yellow-800',
  paid: 'bg-blue-100 text-blue-800',
  shipped: 'bg-indigo-100 text-indigo-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
}

export const ROLES = {
  ADMIN: 'admin',
  CUSTOMER: 'customer',
}

export const TOKEN_KEY = 'mp_token'
export const USER_KEY = 'mp_user'
