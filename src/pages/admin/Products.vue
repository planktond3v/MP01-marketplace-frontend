<script setup>
import { onMounted, ref } from 'vue'
import { useProductStore } from '@/stores/product'
import { useToast } from '@/composables/useToast'
import { useFormat } from '@/composables/useFormat'

const productStore = useProductStore()
const toast = useToast()
const { formatCurrency } = useFormat()

const showForm = ref(false)
const editing = ref(null)
const form = ref(emptyForm())

function emptyForm() {
  return { name: '', description: '', price: 0, stock: 0, image_url: '', category: '' }
}

onMounted(() => productStore.fetchAll({ limit: 100 }))

function openCreate() {
  editing.value = null
  form.value = emptyForm()
  showForm.value = true
}

function openEdit(product) {
  editing.value = product.id
  form.value = { ...product }
  showForm.value = true
}

async function save() {
  try {
    const payload = {
      ...form.value,
      price: Number(form.value.price),
      stock: Number(form.value.stock),
    }
    if (editing.value) {
      await productStore.update(editing.value, payload)
      toast.success('Product updated')
    } else {
      await productStore.create(payload)
      toast.success('Product created')
    }
    showForm.value = false
  } catch (err) {
    toast.error(err.message || 'Save failed')
  }
}

async function remove(id) {
  if (!confirm('Delete this product?')) return
  try {
    await productStore.remove(id)
    toast.success('Product deleted')
  } catch (err) {
    toast.error(err.message || 'Delete failed')
  }
}
</script>

<template>
  <div class="mb-6 flex items-center justify-between">
    <h1 class="text-2xl font-bold">Products</h1>
    <button class="btn-primary" data-test="new-product" @click="openCreate">+ New Product</button>
  </div>

  <div class="card overflow-x-auto">
    <table class="w-full text-left text-sm">
      <thead class="border-b bg-gray-50 text-gray-500">
        <tr>
          <th class="px-4 py-2">Name</th>
          <th class="px-4 py-2">Category</th>
          <th class="px-4 py-2">Price</th>
          <th class="px-4 py-2">Stock</th>
          <th class="px-4 py-2 text-right">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in productStore.items" :key="p.id" class="border-b last:border-0">
          <td class="px-4 py-2 font-medium">{{ p.name }}</td>
          <td class="px-4 py-2">{{ p.category || '-' }}</td>
          <td class="px-4 py-2">{{ formatCurrency(p.price) }}</td>
          <td class="px-4 py-2">{{ p.stock }}</td>
          <td class="px-4 py-2 text-right">
            <button class="mr-2 text-blue-600 hover:underline" @click="openEdit(p)">Edit</button>
            <button class="text-red-600 hover:underline" @click="remove(p.id)">Delete</button>
          </td>
        </tr>
        <tr v-if="!productStore.items.length">
          <td colspan="5" class="px-4 py-6 text-center text-gray-400">No products</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Modal form -->
  <div
    v-if="showForm"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    @click.self="showForm = false"
  >
    <div class="card w-full max-w-lg p-6">
      <h2 class="mb-4 text-lg font-semibold">{{ editing ? 'Edit' : 'New' }} Product</h2>
      <form class="space-y-3" @submit.prevent="save">
        <input v-model="form.name" class="input" placeholder="Name" required />
        <textarea v-model="form.description" class="input" rows="2" placeholder="Description" />
        <div class="grid grid-cols-2 gap-3">
          <input v-model="form.price" type="number" min="0" class="input" placeholder="Price" required />
          <input v-model="form.stock" type="number" min="0" class="input" placeholder="Stock" required />
        </div>
        <input v-model="form.category" class="input" placeholder="Category" />
        <input v-model="form.image_url" class="input" placeholder="Image URL" />
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" class="btn-outline" @click="showForm = false">Cancel</button>
          <button type="submit" class="btn-primary" data-test="save-product">Save</button>
        </div>
      </form>
    </div>
  </div>
</template>
