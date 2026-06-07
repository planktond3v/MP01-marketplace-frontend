<script setup>
import { onMounted } from 'vue'
import { useOrderStore } from '@/stores/order'
import { useToast } from '@/composables/useToast'
import { useFormat } from '@/composables/useFormat'
import { ORDER_STATUSES } from '@/utils/constants'
import StatusBadge from '@/components/StatusBadge.vue'

const orderStore = useOrderStore()
const toast = useToast()
const { formatCurrency, formatDate } = useFormat()

onMounted(() => orderStore.fetchAll())

async function changeStatus(order, status) {
  try {
    await orderStore.updateStatus(order.id, status)
    toast.success(`Order #${order.id} → ${status}`)
  } catch (err) {
    toast.error(err.message || 'Update failed')
  }
}
</script>

<template>
  <h1 class="mb-6 text-2xl font-bold">Orders</h1>

  <div class="card overflow-x-auto">
    <table class="w-full text-left text-sm">
      <thead class="border-b bg-gray-50 text-gray-500">
        <tr>
          <th class="px-4 py-2">Order</th>
          <th class="px-4 py-2">Date</th>
          <th class="px-4 py-2">Items</th>
          <th class="px-4 py-2">Total</th>
          <th class="px-4 py-2">Status</th>
          <th class="px-4 py-2">Update</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="o in orderStore.items" :key="o.id" class="border-b last:border-0">
          <td class="px-4 py-2 font-medium">#{{ o.id }}</td>
          <td class="px-4 py-2 text-gray-500">{{ formatDate(o.created_at) }}</td>
          <td class="px-4 py-2">{{ o.items?.length || 0 }}</td>
          <td class="px-4 py-2">{{ formatCurrency(o.total) }}</td>
          <td class="px-4 py-2"><StatusBadge :status="o.status" /></td>
          <td class="px-4 py-2">
            <select
              class="input py-1"
              :value="o.status"
              data-test="status-select"
              @change="changeStatus(o, $event.target.value)"
            >
              <option v-for="s in ORDER_STATUSES" :key="s" :value="s">{{ s }}</option>
            </select>
          </td>
        </tr>
        <tr v-if="!orderStore.items.length">
          <td colspan="6" class="px-4 py-6 text-center text-gray-400">No orders</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
