import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/CustomerLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('@/pages/Home.vue') },
      { path: 'product/:id', name: 'product-detail', component: () => import('@/pages/ProductDetail.vue') },
      { path: 'cart', name: 'cart', component: () => import('@/pages/Cart.vue') },
      { path: 'checkout', name: 'checkout', component: () => import('@/pages/Checkout.vue'), meta: { requiresAuth: true } },
      { path: 'payment/:id', name: 'payment', component: () => import('@/pages/Payment.vue'), meta: { requiresAuth: true } },
      { path: 'success/:id', name: 'success', component: () => import('@/pages/Success.vue'), meta: { requiresAuth: true } },
      { path: 'orders', name: 'orders', component: () => import('@/pages/OrderHistory.vue'), meta: { requiresAuth: true } },
    ],
  },
  {
    path: '/admin/login',
    name: 'admin-login',
    component: () => import('@/pages/admin/Login.vue'),
  },
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      { path: '', redirect: { name: 'admin-dashboard' } },
      { path: 'dashboard', name: 'admin-dashboard', component: () => import('@/pages/admin/Dashboard.vue') },
      { path: 'products', name: 'admin-products', component: () => import('@/pages/admin/Products.vue') },
      { path: 'orders', name: 'admin-orders', component: () => import('@/pages/admin/Orders.vue') },
    ],
  },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/pages/NotFound.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

// Global navigation guard for auth + role protection.
router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: to.path.startsWith('/admin') ? 'admin-login' : 'home', query: { redirect: to.fullPath } }
  }
  if (to.meta.requiresAdmin && !auth.isAdmin) {
    return { name: 'home' }
  }
  return true
})

export default router
