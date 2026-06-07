<script setup>
import { onMounted } from 'vue'
import { useOrderStore } from '@/stores/order'
import { useFormat } from '@/composables/useFormat'
import StatusBadge from '@/components/StatusBadge.vue'
import EmptyState from '@/components/EmptyState.vue'

const orderStore = useOrderStore()
const { formatCurrency, formatDate } = useFormat()

onMounted(() => orderStore.fetchAll())
</script>

<template>
  <h1 class="mb-6 text-2xl font-bold">Order History</h1>

  <div v-if="orderStore.loading" class="space-y-3">
    <div v-for="n in 3" :key="n" class="h-24 animate-pulse rounded-lg bg-gray-200" />
  </div>

  <EmptyState
    v-else-if="!orderStore.items.length"
    title="No orders yet"
    message="Your placed orders will appear here."
    icon="🧾"
  />

  <div v-else class="space-y-4">
    <div v-for="order in orderStore.items" :key="order.id" class="card p-4" data-test="order-row">
      <div class="flex items-center justify-between">
        <div>
          <p class="font-semibold">Order #{{ order.id }}</p>
          <p class="text-xs text-gray-500">{{ formatDate(order.created_at) }}</p>
        </div>
        <StatusBadge :status="order.status" />
      </div>

      <ul class="mt-3 divide-y text-sm">
        <li v-for="item in order.items" :key="item.id" class="flex justify-between py-1">
          <span>{{ item.name }} × {{ item.quantity }}</span>
          <span>{{ formatCurrency(item.subtotal) }}</span>
        </li>
      </ul>

      <div class="mt-3 flex justify-between border-t pt-3 font-bold">
        <span>Total</span><span class="text-brand">{{ formatCurrency(order.total) }}</span>
      </div>
    </div>
  </div>
</template>
