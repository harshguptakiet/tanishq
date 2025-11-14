<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <h1 class="text-2xl font-semibold text-secondary">Edit category</h1>
        <p class="text-sm text-muted">Slug: {{ category.slug }}</p>
      </div>
      <button class="btn-primary">Update</button>
    </div>
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <input v-model="category.name" class="mb-4 w-full rounded-2xl border border-gray-200 px-4 py-3" />
      <textarea v-model="category.description" class="w-full rounded-2xl border border-gray-200 px-4 py-3"></textarea>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const category = ref({
  slug: 'rings',
  name: 'Rings',
  description: 'Statement solitaires and stackables.',
})
</script>

