<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="mx-auto max-w-md py-10 text-center">
    <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">
      ✅
    </div>
    <h1 class="mt-6 text-2xl font-bold">Payment Successful!</h1>
    <p class="mt-2 text-gray-600">
      Your order <span class="font-semibold">#{{ route.params.id }}</span> has been placed and paid.
    </p>

    <div class="mt-8 flex justify-center gap-3">
      <RouterLink :to="{ name: 'orders' }" class="btn-primary">View My Orders</RouterLink>
      <RouterLink :to="{ name: 'home' }" class="btn-outline">Continue Shopping</RouterLink>
    </div>
  </div>
</template>
