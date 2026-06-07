<script setup></script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center text-center">
    <h1 class="text-6xl font-bold text-brand">404</h1>
    <p class="mt-2 text-gray-600">Page not found.</p>
    <RouterLink :to="{ name: 'home' }" class="btn-primary mt-6">Go Home</RouterLink>
  </div>
</template>
