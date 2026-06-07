<script setup>
import { onMounted, ref, computed, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useOrderStore } from '@/stores/order'
import { useFormat } from '@/composables/useFormat'

const route = useRoute()
const router = useRouter()
const orderStore = useOrderStore()
const { formatCurrency } = useFormat()

const order = computed(() => orderStore.current)
const seconds = ref(120)
let timer

// Generate a deterministic fake QRIS payload for display.
const qrData = computed(() => `00020101021126QRIS-ORDER-${route.params.id}-${order.value?.total || 0}`)
const qrImage = computed(
  () => `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(qrData.value)}`,
)

onMounted(async () => {
  if (!order.value || String(order.value.id) !== String(route.params.id)) {
    await orderStore.fetchOne(route.params.id)
  }
  timer = setInterval(() => {
    if (seconds.value > 0) seconds.value -= 1
  }, 1000)
})

onUnmounted(() => clearInterval(timer))

const countdown = computed(() => {
  const m = String(Math.floor(seconds.value / 60)).padStart(2, '0')
  const s = String(seconds.value % 60).padStart(2, '0')
  return `${m}:${s}`
})

// Simulate the payment provider confirming the transaction.
function confirmPayment() {
  router.push({ name: 'success', params: { id: route.params.id } })
}
</script>

<template>
  <div class="mx-auto max-w-md">
    <div class="card p-6 text-center">
      <h1 class="text-xl font-bold">Scan to Pay with QRIS</h1>
      <p class="mt-1 text-sm text-gray-500">Order #{{ route.params.id }}</p>

      <img
        :src="qrImage"
        alt="QRIS Code"
        class="mx-auto my-6 h-60 w-60 rounded-lg border p-2"
        data-test="qris-image"
      />

      <p class="text-2xl font-bold text-brand">{{ formatCurrency(order?.total || 0) }}</p>
      <p class="mt-2 text-sm text-gray-500">
        Complete payment within <span class="font-semibold text-red-600">{{ countdown }}</span>
      </p>

      <button class="btn-primary mt-6 w-full" data-test="confirm-pay" @click="confirmPayment">
        I Have Paid
      </button>
      <p class="mt-3 text-xs text-gray-400">
        This is a simulated payment page for demonstration purposes.
      </p>
    </div>
  </div>
</template>
