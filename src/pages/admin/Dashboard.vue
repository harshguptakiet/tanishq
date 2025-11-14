<template>
  <div class="space-y-6">
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <div v-for="(value, key) in adminStore.kpis" :key="key" class="rounded-3xl border border-gray-100 bg-white p-5 shadow-card">
        <p class="text-sm uppercase tracking-wide text-muted">{{ key }}</p>
        <p class="mt-2 text-3xl font-semibold text-secondary">{{ value }}</p>
      </div>
    </div>
    <div class="grid gap-6 lg:grid-cols-3">
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card lg:col-span-2">
        <h3 class="text-lg font-semibold text-secondary">Weekly revenue</h3>
        <div class="mt-6 flex items-end gap-4">
          <div v-for="point in adminStore.salesTrend" :key="point.label" class="flex flex-1 flex-col items-center gap-2">
            <div class="w-full rounded-full bg-primary-200" :style="{ height: `${point.value / 4000}px` }"></div>
            <p class="text-xs text-muted">{{ point.label }}</p>
          </div>
        </div>
      </div>
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
        <h3 class="text-lg font-semibold text-secondary">Top products</h3>
        <ul class="mt-4 space-y-3">
          <li v-for="product in adminStore.topProducts" :key="product.id" class="flex items-center justify-between text-sm">
            <span>{{ product.name }}</span>
            <span class="text-muted">{{ product.unitsSold }} units</span>
          </li>
        </ul>
      </div>
    </div>
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h3 class="text-lg font-semibold text-secondary">Recent orders</h3>
      <DataTable :columns="columns" :rows="adminStore.recentOrders">
        <template #cell-customer="{ row }">
          <div>
            <p class="font-semibold text-secondary">{{ row.customer }}</p>
            <p class="text-xs text-muted">{{ row.email }}</p>
          </div>
        </template>
        <template #actions="{ row }">
          <RouterLink :to="`/admin/orders/${row.id}`" class="text-sm font-semibold text-primary-600">View</RouterLink>
        </template>
      </DataTable>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import DataTable from '@/components/DataTable.vue'
import { useAdminStore } from '@/stores/useAdminStore'

const adminStore = useAdminStore()
const columns = [
  { key: 'id', label: 'Order' },
  { key: 'customer', label: 'Customer' },
  { key: 'status', label: 'Status' },
  { key: 'total', label: 'Amount' },
]

onMounted(() => {
  adminStore.fetchDashboard()
})
</script>

