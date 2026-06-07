<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

const links = [
  { name: 'admin-dashboard', label: 'Dashboard', icon: '📊' },
  { name: 'admin-products', label: 'Products', icon: '📦' },
  { name: 'admin-orders', label: 'Orders', icon: '🧾' },
]

function logout() {
  auth.logout()
  router.push({ name: 'admin-login' })
}
</script>

<template>
  <div class="min-h-screen md:flex">
    <aside class="bg-gray-900 text-gray-100 md:w-60">
      <div class="px-5 py-4 text-lg font-bold">🛍️ Admin</div>
      <nav class="flex md:flex-col">
        <RouterLink
          v-for="l in links"
          :key="l.name"
          :to="{ name: l.name }"
          class="flex-1 px-5 py-3 text-sm hover:bg-gray-800"
          active-class="bg-brand text-white"
        >
          <span class="mr-2">{{ l.icon }}</span>{{ l.label }}
        </RouterLink>
      </nav>
    </aside>

    <div class="flex-1">
      <header class="flex items-center justify-between border-b bg-white px-6 py-3">
        <h1 class="text-lg font-semibold">Admin Panel</h1>
        <div class="flex items-center gap-3 text-sm">
          <span class="text-gray-600">{{ auth.userName }}</span>
          <button class="btn-outline" data-test="admin-logout" @click="logout">Logout</button>
        </div>
      </header>
      <main class="p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>
