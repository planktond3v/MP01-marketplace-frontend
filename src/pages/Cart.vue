<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import { useFormat } from '@/composables/useFormat'
import QuantitySelector from '@/components/QuantitySelector.vue'
import EmptyState from '@/components/EmptyState.vue'

const cart = useCartStore()
const auth = useAuthStore()
const router = useRouter()
const toast = useToast()
const { formatCurrency } = useFormat()

function checkout() {
  if (!auth.isAuthenticated) {
    toast.info('Please login to checkout')
    router.push({ name: 'admin-login', query: { redirect: '/checkout' } })
    return
  }
  router.push({ name: 'checkout' })
}
</script>

<template>
  <h1 class="mb-6 text-2xl font-bold">Your Cart</h1>

  <EmptyState v-if="cart.isEmpty" title="Your cart is empty" icon="🛒">
    <RouterLink :to="{ name: 'home' }" class="btn-primary mt-4">Browse Products</RouterLink>
  </EmptyState>

  <div v-else class="grid gap-6 lg:grid-cols-3">
    <div class="space-y-4 lg:col-span-2">
      <div
        v-for="item in cart.items"
        :key="item.product_id"
        class="card flex items-center gap-4 p-3"
        data-test="cart-item"
      >
        <img
          :src="item.image_url || `https://picsum.photos/seed/${item.product_id}/100`"
          :alt="item.name"
          class="h-16 w-16 rounded object-cover"
        />
        <div class="flex-1">
          <p class="font-medium">{{ item.name }}</p>
          <p class="text-sm text-brand">{{ formatCurrency(item.price) }}</p>
        </div>
        <QuantitySelector
          :model-value="item.quantity"
          :max="item.stock || 99"
          @update:model-value="(q) => cart.updateQuantity(item.product_id, q)"
        />
        <button
          class="text-sm text-red-600 hover:underline"
          data-test="remove"
          @click="cart.remove(item.product_id)"
        >
          Remove
        </button>
      </div>
    </div>

    <div class="card h-fit p-4">
      <h2 class="mb-3 text-lg font-semibold">Summary</h2>
      <div class="flex justify-between text-sm">
        <span>Items</span><span>{{ cart.count }}</span>
      </div>
      <div class="mt-2 flex justify-between text-lg font-bold">
        <span>Total</span><span class="text-brand">{{ formatCurrency(cart.total) }}</span>
      </div>
      <button class="btn-primary mt-4 w-full" data-test="checkout" @click="checkout">
        Checkout
      </button>
    </div>
  </div>
</template>
