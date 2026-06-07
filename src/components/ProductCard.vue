<script setup>
import { computed } from 'vue'
import { useFormat } from '@/composables/useFormat'

const props = defineProps({
  product: { type: Object, required: true },
})

const emit = defineEmits(['add'])

const { formatCurrency, truncate } = useFormat()
const outOfStock = computed(() => props.product.stock <= 0)
const image = computed(
  () => props.product.image_url || `https://picsum.photos/seed/${props.product.id}/400`,
)
</script>

<template>
  <div class="card flex flex-col overflow-hidden transition hover:shadow-md">
    <RouterLink :to="{ name: 'product-detail', params: { id: product.id } }">
      <img :src="image" :alt="product.name" class="h-40 w-full object-cover" loading="lazy" />
    </RouterLink>
    <div class="flex flex-1 flex-col p-3">
      <RouterLink
        :to="{ name: 'product-detail', params: { id: product.id } }"
        class="line-clamp-2 text-sm font-medium hover:text-brand"
      >
        {{ truncate(product.name, 50) }}
      </RouterLink>
      <p class="mt-2 text-base font-semibold text-brand">{{ formatCurrency(product.price) }}</p>
      <p class="mt-1 text-xs text-gray-500">Stock: {{ product.stock }}</p>
      <button
        class="btn-primary mt-3 w-full"
        :disabled="outOfStock"
        data-test="add-btn"
        @click="emit('add', product)"
      >
        {{ outOfStock ? 'Out of Stock' : 'Add to Cart' }}
      </button>
    </div>
  </div>
</template>
