<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <h1 class="text-2xl font-semibold text-secondary">Categories</h1>
        <p class="text-sm text-muted">Drag to reorder, edit purities, manage icons.</p>
      </div>
      <RouterLink to="/admin/categories/create" class="btn-primary">Add category</RouterLink>
    </div>
    <div class="space-y-3">
      <div v-for="category in categories" :key="category.id" class="flex items-center gap-3 rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
        <span class="text-muted">☰</span>
        <div class="h-16 w-16 rounded-2xl bg-gray-100"></div>
        <div class="flex-1">
          <p class="font-semibold text-secondary">{{ category.name }}</p>
          <p class="text-xs text-muted">{{ category.products }} products</p>
        </div>
        <RouterLink :to="`/admin/categories/${category.id}`" class="btn-ghost">Edit</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const categories = [
  { id: 1, name: 'Rings', products: 240 },
  { id: 2, name: 'Necklaces', products: 98 },
]
</script>

