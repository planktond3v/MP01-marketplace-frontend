<script setup>
import { computed } from 'vue'
import { STATUS_STYLES } from '@/utils/constants'

const props = defineProps({
  status: { type: String, required: true },
})

const cls = computed(() => STATUS_STYLES[props.status] || 'bg-gray-100 text-gray-700')
</script>

<template>
  <span class="badge capitalize" :class="cls">{{ status }}</span>
</template>
