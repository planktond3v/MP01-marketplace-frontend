<script setup>
import { ref } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue', 'search'])

const local = ref(props.modelValue)

function submit() {
  emit('update:modelValue', local.value)
  emit('search', local.value)
}
</script>

<template>
  <form class="flex w-full gap-2" @submit.prevent="submit">
    <input
      v-model="local"
      type="text"
      class="input"
      placeholder="Search products..."
      data-test="search-input"
    />
    <button type="submit" class="btn-primary shrink-0" data-test="search-submit">Search</button>
  </form>
</template>
