<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const auth = useAuthStore()
const cart = useCartStore()
const router = useRouter()

const cartCount = computed(() => cart.count)

function logout() {
  auth.logout()
  router.push({ name: 'home' })
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-40 bg-brand text-white shadow">
      <div class="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <RouterLink :to="{ name: 'home' }" class="flex items-center gap-2 text-lg font-bold">
          🛍️ <span class="hidden sm:inline">Marketplace</span>
        </RouterLink>

        <nav class="ml-auto flex items-center gap-3 text-sm">
          <RouterLink :to="{ name: 'cart' }" class="relative" data-test="cart-link">
            Cart
            <span
              v-if="cartCount"
              class="absolute -right-3 -top-2 rounded-full bg-white px-1.5 text-xs font-bold text-brand"
            >
              {{ cartCount }}
            </span>
          </RouterLink>

          <template v-if="auth.isAuthenticated">
            <RouterLink :to="{ name: 'orders' }">Orders</RouterLink>
            <RouterLink v-if="auth.isAdmin" :to="{ name: 'admin-dashboard' }">Admin</RouterLink>
            <span class="hidden sm:inline opacity-90">Hi, {{ auth.userName }}</span>
            <button class="underline" data-test="logout" @click="logout">Logout</button>
          </template>
          <RouterLink v-else :to="{ name: 'admin-login' }">Login</RouterLink>
        </nav>
      </div>
    </header>

    <main class="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
      <RouterView />
    </main>

    <footer class="border-t bg-white py-6 text-center text-sm text-gray-500">
      © 2026 Marketplace. Built with Vue 3 + Go.
    </footer>
  </div>
</template>
