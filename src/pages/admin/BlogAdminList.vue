<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <h1 class="text-2xl font-semibold text-secondary">Blog posts</h1>
        <p class="text-sm text-muted">Editorial pipeline with status badges.</p>
      </div>
      <RouterLink to="/admin/blogs/create" class="btn-primary">New story</RouterLink>
    </div>
    <DataTable :columns="columns" :rows="posts">
      <template #cell-status="{ row }">
        <span class="badge" :class="row.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'">
          {{ row.status }}
        </span>
      </template>
      <template #actions="{ row }">
        <RouterLink :to="`/admin/blogs/${row.id}`" class="text-primary-600">Edit</RouterLink>
      </template>
    </DataTable>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import DataTable from '@/components/DataTable.vue'

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'author', label: 'Author' },
  { key: 'status', label: 'Status' },
]

const posts = [
  { id: 1, title: 'Trends 2026', author: 'Editorial', status: 'Draft' },
  { id: 2, title: 'Jaipur ateliers', author: 'Meera', status: 'Published' },
]
</script>

