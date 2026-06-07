<script setup>
import { useToast } from '@/composables/useToast'

const { toasts, dismiss } = useToast()

const styles = {
  success: 'bg-green-600',
  error: 'bg-red-600',
  info: 'bg-gray-800',
}
</script>

<template>
  <div class="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
    <div
      v-for="t in toasts"
      :key="t.id"
      class="flex items-center gap-3 rounded-md px-4 py-2 text-sm text-white shadow-lg"
      :class="styles[t.type] || styles.info"
      role="alert"
      @click="dismiss(t.id)"
    >
      {{ t.message }}
    </div>
  </div>
</template>
