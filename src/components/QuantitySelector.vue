<script setup>
const props = defineProps({
  modelValue: { type: Number, required: true },
  max: { type: Number, default: 99 },
})
const emit = defineEmits(['update:modelValue'])

function set(val) {
  const clamped = Math.min(props.max, Math.max(1, val))
  emit('update:modelValue', clamped)
}
</script>

<template>
  <div class="inline-flex items-center rounded-md border border-gray-300">
    <button
      type="button"
      class="px-3 py-1 text-lg leading-none hover:bg-gray-100"
      data-test="decrement"
      @click="set(modelValue - 1)"
    >
      −
    </button>
    <span class="w-10 text-center text-sm" data-test="qty">{{ modelValue }}</span>
    <button
      type="button"
      class="px-3 py-1 text-lg leading-none hover:bg-gray-100"
      data-test="increment"
      @click="set(modelValue + 1)"
    >
      +
    </button>
  </div>
</template>
