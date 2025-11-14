<template>
  <div class="space-y-6">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="text-2xl font-semibold text-secondary">Users</h1>
      <p class="text-sm text-muted">See verified shoppers and admin collaborators.</p>
    </div>
    <DataTable :columns="columns" :rows="users">
      <template #cell-name="{ row }">
        <div>
          <p class="font-semibold text-secondary">{{ row.name }}</p>
          <p class="text-xs text-muted">{{ row.email }}</p>
        </div>
      </template>
      <template #actions="{ row }">
        <RouterLink :to="`/admin/users/${row.id}`" class="text-primary-600">Manage</RouterLink>
      </template>
    </DataTable>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import DataTable from '@/components/DataTable.vue'

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'orders', label: 'Orders' },
]

const users = [
  { id: 1, name: 'Natasha Sharma', email: 'natasha@email.com', role: 'Customer', orders: 12 },
  { id: 2, name: 'Aarti Singh', email: 'aarti@jwellery.app', role: 'Admin', orders: 0 },
]
</script>

