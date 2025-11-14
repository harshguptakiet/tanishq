<template>
  <div class="space-y-6">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="text-2xl font-semibold text-secondary">Orders</h1>
      <p class="text-sm text-muted">Fulfilment ready dashboard with refund trigger.</p>
    </div>
    <DataTable :columns="columns" :rows="orders">
      <template #cell-customer="{ row }">
        <div>
          <p class="font-semibold text-secondary">{{ row.customer }}</p>
          <p class="text-xs text-muted">{{ row.city }}</p>
        </div>
      </template>
      <template #cell-status="{ row }">
        <span class="badge" :class="statusColor(row.status)">{{ row.status }}</span>
      </template>
      <template #actions="{ row }">
        <div class="flex gap-2 text-sm">
          <RouterLink :to="`/admin/orders/${row.id}`" class="text-primary-600">View</RouterLink>
          <button class="text-red-500" @click="openRefund(row)">Refund</button>
        </div>
      </template>
    </DataTable>
    <Modal :open="Boolean(selectedOrder)" @close="selectedOrder = null">
      <h3 class="text-xl font-semibold text-secondary">Refund order?</h3>
      <p class="text-sm text-muted">Initiate manual refund for {{ selectedOrder?.id }}</p>
      <div class="mt-4 flex gap-3">
        <button class="btn-ghost flex-1" @click="selectedOrder = null">Cancel</button>
        <button class="btn-secondary flex-1">Refund</button>
      </div>
    </Modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import DataTable from '@/components/DataTable.vue'
import Modal from '@/components/Modal.vue'

const columns = [
  { key: 'id', label: 'Order' },
  { key: 'customer', label: 'Customer' },
  { key: 'status', label: 'Status' },
  { key: 'total', label: 'Total' },
]

const orders = [
  { id: 'JW-10923', customer: 'Natasha Sharma', city: 'Mumbai', status: 'Processing', total: '₹1,24,500' },
  { id: 'JW-10901', customer: 'Ishaan Malhotra', city: 'Delhi', status: 'Delivered', total: '₹78,900' },
]

const statusColor = (status) => (status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700')
const selectedOrder = ref(null)
const openRefund = (order) => {
  selectedOrder.value = order
}
</script>

