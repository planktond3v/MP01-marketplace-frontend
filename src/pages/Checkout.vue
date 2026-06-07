<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import { useFormat } from '@/composables/useFormat'

const cart = useCartStore()
const orderStore = useOrderStore()
const auth = useAuthStore()
const router = useRouter()
const toast = useToast()
const { formatCurrency } = useFormat()

const submitting = ref(false)

async function placeOrder() {
  if (cart.isEmpty) return
  submitting.value = true
  try {
    const order = await orderStore.checkout(cart.toOrderItems())
    cart.clear()
    router.push({ name: 'payment', params: { id: order.id } })
  } catch (err) {
    toast.error(err.message || 'Checkout failed')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <h1 class="mb-6 text-2xl font-bold">Checkout</h1>

  <div class="grid gap-6 lg:grid-cols-3">
    <div class="space-y-4 lg:col-span-2">
      <div class="card p-4">
        <h2 class="mb-2 font-semibold">Customer</h2>
        <p class="text-sm text-gray-600">{{ auth.userName }}</p>
        <p class="text-sm text-gray-600">{{ auth.user?.email }}</p>
      </div>

      <div class="card p-4">
        <h2 class="mb-3 font-semibold">Order Items</h2>
        <div
          v-for="item in cart.items"
          :key="item.product_id"
          class="flex justify-between border-b py-2 text-sm last:border-0"
        >
          <span>{{ item.name }} × {{ item.quantity }}</span>
          <span>{{ formatCurrency(item.price * item.quantity) }}</span>
        </div>
      </div>

      <div class="card p-4">
        <h2 class="mb-2 font-semibold">Payment Method</h2>
        <label class="flex items-center gap-2 text-sm">
          <input type="radio" checked readonly /> QRIS (Scan & Pay)
        </label>
      </div>
    </div>

    <div class="card h-fit p-4">
      <h2 class="mb-3 text-lg font-semibold">Total</h2>
      <div class="flex justify-between text-lg font-bold">
        <span>Amount</span><span class="text-brand">{{ formatCurrency(cart.total) }}</span>
      </div>
      <button
        class="btn-primary mt-4 w-full"
        :disabled="submitting || cart.isEmpty"
        data-test="place-order"
        @click="placeOrder"
      >
        {{ submitting ? 'Processing…' : 'Place Order' }}
      </button>
    </div>
  </div>
</template>
