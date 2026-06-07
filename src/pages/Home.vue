<script setup>
import { onMounted } from 'vue'
import { useProductStore } from '@/stores/product'
import { useCartStore } from '@/stores/cart'
import { useToast } from '@/composables/useToast'
import ProductCard from '@/components/ProductCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import EmptyState from '@/components/EmptyState.vue'

const productStore = useProductStore()
const cart = useCartStore()
const toast = useToast()

onMounted(() => productStore.fetchAll())

function onSearch(term) {
  productStore.setSearch(term)
  productStore.fetchAll()
}

function addToCart(product) {
  cart.add(product)
  toast.success(`${product.name} added to cart`)
}

function goToPage(page) {
  productStore.meta.page = page
  productStore.fetchAll()
}
</script>

<template>
  <section>
    <div class="mb-6">
      <SearchBar :model-value="productStore.filters.search" @search="onSearch" />
    </div>

    <div v-if="productStore.loading" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      <div v-for="n in 8" :key="n" class="h-64 animate-pulse rounded-lg bg-gray-200" />
    </div>

    <EmptyState
      v-else-if="!productStore.items.length"
      title="No products found"
      message="Try a different search term."
    />

    <div v-else>
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <ProductCard
          v-for="product in productStore.items"
          :key="product.id"
          :product="product"
          @add="addToCart"
        />
      </div>

      <div v-if="productStore.totalPages > 1" class="mt-8 flex justify-center gap-2">
        <button
          v-for="p in productStore.totalPages"
          :key="p"
          class="btn-outline px-3 py-1"
          :class="{ 'bg-brand text-white': p === productStore.meta.page }"
          @click="goToPage(p)"
        >
          {{ p }}
        </button>
      </div>
    </div>
  </section>
</template>
