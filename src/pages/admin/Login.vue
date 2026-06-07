<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
const toast = useToast()

const form = ref({ email: '', password: '' })

async function submit() {
  try {
    const user = await auth.login(form.value)
    toast.success(`Welcome, ${user.name}`)
    const redirect = route.query.redirect
    if (redirect) {
      router.push(redirect)
    } else {
      router.push({ name: user.role === 'admin' ? 'admin-dashboard' : 'home' })
    }
  } catch (err) {
    toast.error(err.message || 'Login failed')
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-100 px-4">
    <div class="card w-full max-w-sm p-6">
      <div class="mb-6 text-center">
        <div class="text-3xl">🛍️</div>
        <h1 class="mt-2 text-xl font-bold">Marketplace Login</h1>
        <p class="text-sm text-gray-500">Sign in to your account</p>
      </div>

      <form class="space-y-4" @submit.prevent="submit">
        <div>
          <label class="mb-1 block text-sm font-medium">Email</label>
          <input v-model="form.email" type="email" class="input" required data-test="email" />
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium">Password</label>
          <input
            v-model="form.password"
            type="password"
            class="input"
            required
            data-test="password"
          />
        </div>

        <p v-if="auth.error" class="text-sm text-red-600" data-test="error">{{ auth.error }}</p>

        <button class="btn-primary w-full" :disabled="auth.loading" data-test="submit">
          {{ auth.loading ? 'Signing in…' : 'Sign In' }}
        </button>
      </form>

      <p class="mt-4 text-center text-xs text-gray-400">
        Demo admin: admin@marketplace.local / Admin123!
      </p>
    </div>
  </div>
</template>
