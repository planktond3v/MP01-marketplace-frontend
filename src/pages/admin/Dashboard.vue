<script setup>
import { onMounted, computed } from 'vue'
import { useProductStore } from '@/stores/product'
import { useOrderStore } from '@/stores/order'
import { useFormat } from '@/composables/useFormat'
import StatusBadge from '@/components/StatusBadge.vue'

const productStore = useProductStore()
const orderStore = useOrderStore()
const { formatCurrency } = useFormat()

onMounted(() => {
  productStore.fetchAll({ limit: 100 })
  orderStore.fetchAll()
})

const revenue = computed(() =>
  orderStore.items
    .filter((o) => ['paid', 'shipped', 'completed'].includes(o.status))
    .reduce((sum, o) => sum + o.total, 0),
)
const pendingCount = computed(() => orderStore.items.filter((o) => o.status === 'pending').length)
const recentOrders = computed(() => orderStore.items.slice(0, 5))
</script>

<template>
  <h1 class="mb-6 text-2xl font-bold">Dashboard</h1>

  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <div class="card p-4">
      <p class="text-sm text-gray-500">Products</p>
      <p class="mt-1 text-2xl font-bold" data-test="stat-products">{{ productStore.meta.total }}</p>
    </div>
    <div class="card p-4">
      <p class="text-sm text-gray-500">Orders</p>
      <p class="mt-1 text-2xl font-bold" data-test="stat-orders">{{ orderStore.items.length }}</p>
    </div>
    <div class="card p-4">
      <p class="text-sm text-gray-500">Pending</p>
      <p class="mt-1 text-2xl font-bold text-yellow-600">{{ pendingCount }}</p>
    </div>
    <div class="card p-4">
      <p class="text-sm text-gray-500">Revenue</p>
      <p class="mt-1 text-2xl font-bold text-green-600">{{ formatCurrency(revenue) }}</p>
    </div>
  </div>

  <div class="card mt-6 p-4">
    <h2 class="mb-3 font-semibold">Recent Orders</h2>
    <table class="w-full text-left text-sm">
      <thead class="border-b text-gray-500">
        <tr>
          <th class="py-2">Order</th>
          <th>Total</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="o in recentOrders" :key="o.id" class="border-b last:border-0">
          <td class="py-2">#{{ o.id }}</td>
          <td>{{ formatCurrency(o.total) }}</td>
          <td><StatusBadge :status="o.status" /></td>
        </tr>
        <tr v-if="!recentOrders.length">
          <td colspan="3" class="py-4 text-center text-gray-400">No orders yet</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
