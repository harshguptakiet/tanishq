<template>
  <div class="container mx-auto space-y-6 px-4 py-10">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="section-title">My orders</h1>
      <p class="text-sm text-muted">Track shipments, download invoices, initiate returns.</p>
    </div>
    <div class="space-y-4">
      <article v-for="order in orders" :key="order.id" class="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
        <div class="flex flex-wrap items-center gap-4">
          <div>
            <p class="text-xs uppercase tracking-wide text-muted">Order ID</p>
            <p class="text-lg font-semibold text-secondary">#{{ order.id }}</p>
          </div>
          <div>
            <p class="text-xs uppercase tracking-wide text-muted">Placed on</p>
            <p class="text-sm text-secondary">{{ order.date }}</p>
          </div>
          <div>
            <p class="text-xs uppercase tracking-wide text-muted">Status</p>
            <span class="badge" :class="statusColor(order.status)">{{ order.status }}</span>
          </div>
          <div class="ml-auto text-right">
            <p class="text-xs text-muted">Amount</p>
            <p class="text-lg font-semibold text-secondary">{{ order.total }}</p>
          </div>
        </div>
        <div class="mt-4 flex flex-wrap items-center gap-3">
          <RouterLink :to="`/account/orders/${order.id}`" class="btn-ghost">View details</RouterLink>
          <button class="btn-primary">Track shipment</button>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const orders = [
  { id: 'JW-10923', date: '12 Nov 2025', status: 'Shipped', total: '₹1,25,000' },
  { id: 'JW-10898', date: '05 Nov 2025', status: 'Delivered', total: '₹74,500' },
  { id: 'JW-10811', date: '20 Oct 2025', status: 'Processing', total: '₹2,05,400' },
]

const statusColor = (status) => {
  switch (status) {
    case 'Delivered':
      return 'bg-green-100 text-green-700'
    case 'Shipped':
      return 'bg-blue-100 text-blue-700'
    default:
      return 'bg-yellow-100 text-yellow-700'
  }
}
</script>

