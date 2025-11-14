<template>
  <div class="space-y-6">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="text-2xl font-semibold text-secondary">CMS pages</h1>
      <p class="text-sm text-muted">Update terms, about, FAQs with version control.</p>
    </div>
    <DataTable :columns="columns" :rows="pages">
      <template #actions="{ row }">
        <RouterLink :to="`/admin/cms/${row.id}`" class="text-primary-600">Edit</RouterLink>
      </template>
    </DataTable>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import DataTable from '@/components/DataTable.vue'

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'slug', label: 'Slug' },
  { key: 'updatedAt', label: 'Updated' },
]

const pages = [
  { id: 1, title: 'About JWELLERY', slug: '/about', updatedAt: '10 Nov 2025' },
  { id: 2, title: 'Care guide', slug: '/care', updatedAt: '05 Nov 2025' },
]
</script>

