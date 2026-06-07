<script setup>
defineProps({
  title: { type: String, default: 'Nothing here' },
  message: { type: String, default: '' },
  icon: { type: String, default: '📦' },
})
</script>

<template>
  <div class="flex flex-col items-center justify-center py-16 text-center">
    <div class="text-5xl">{{ icon }}</div>
    <h3 class="mt-4 text-lg font-semibold text-gray-700">{{ title }}</h3>
    <p v-if="message" class="mt-1 text-sm text-gray-500">{{ message }}</p>
    <slot />
  </div>
</template>
