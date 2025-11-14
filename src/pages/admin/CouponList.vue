<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <h1 class="text-2xl font-semibold text-secondary">Coupons</h1>
        <p class="text-sm text-muted">Control cart incentives and limited time codes.</p>
      </div>
      <RouterLink to="/admin/coupons/create" class="btn-primary">Add coupon</RouterLink>
    </div>
    <DataTable :columns="columns" :rows="coupons">
      <template #actions="{ row }">
        <RouterLink :to="`/admin/coupons/${row.id}`" class="text-primary-600">Edit</RouterLink>
      </template>
    </DataTable>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import DataTable from '@/components/DataTable.vue'

const columns = [
  { key: 'code', label: 'Code' },
  { key: 'type', label: 'Type' },
  { key: 'value', label: 'Value' },
  { key: 'usage', label: 'Usage' },
]

const coupons = [
  { id: 1, code: 'GOLD10', type: 'Percent', value: '10%', usage: '122' },
  { id: 2, code: 'FLAT5000', type: 'Flat', value: '₹5,000', usage: '43' },
]
</script>

