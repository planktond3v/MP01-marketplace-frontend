<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/product'
import { useCartStore } from '@/stores/cart'
import { useToast } from '@/composables/useToast'
import { useFormat } from '@/composables/useFormat'
import QuantitySelector from '@/components/QuantitySelector.vue'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cart = useCartStore()
const toast = useToast()
const { formatCurrency } = useFormat()

const qty = ref(1)
const product = computed(() => productStore.current)
const image = computed(
  () => product.value?.image_url || `https://picsum.photos/seed/${product.value?.id}/600`,
)

onMounted(() => productStore.fetchOne(route.params.id))

function addToCart() {
  cart.add(product.value, qty.value)
  toast.success('Added to cart')
}

function buyNow() {
  cart.add(product.value, qty.value)
  router.push({ name: 'cart' })
}
</script>

<template>
  <div v-if="productStore.loading" class="h-96 animate-pulse rounded-lg bg-gray-200" />

  <div v-else-if="product" class="grid gap-8 md:grid-cols-2">
    <img :src="image" :alt="product.name" class="w-full rounded-lg object-cover" />

    <div>
      <span class="badge bg-brand-light text-brand">{{ product.category || 'General' }}</span>
      <h1 class="mt-2 text-2xl font-bold">{{ product.name }}</h1>
      <p class="mt-3 text-3xl font-bold text-brand">{{ formatCurrency(product.price) }}</p>
      <p class="mt-1 text-sm text-gray-500">Stock available: {{ product.stock }}</p>
      <p class="mt-4 whitespace-pre-line text-gray-700">{{ product.description || 'No description.' }}</p>

      <div class="mt-6 flex items-center gap-4">
        <QuantitySelector v-model="qty" :max="product.stock" />
        <button class="btn-outline" :disabled="product.stock <= 0" @click="addToCart">
          Add to Cart
        </button>
        <button class="btn-primary" :disabled="product.stock <= 0" @click="buyNow">Buy Now</button>
      </div>
    </div>
  </div>

  <p v-else class="py-16 text-center text-gray-500">Product not found.</p>
</template>
