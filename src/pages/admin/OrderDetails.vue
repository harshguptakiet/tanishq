<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <p class="text-sm uppercase tracking-wide text-muted">Order</p>
        <h1 class="text-3xl font-semibold text-secondary">#{{ order.id }}</h1>
      </div>
      <div class="flex gap-3">
        <button class="btn-ghost" @click="printLabel">Print shipping label</button>
        <button class="btn-secondary" @click="showRefund = true">Issue refund</button>
      </div>
    </div>
    <div class="grid gap-6 lg:grid-cols-3">
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card lg:col-span-2">
        <h3 class="text-lg font-semibold text-secondary">Items</h3>
        <div class="mt-4 divide-y divide-gray-100">
          <div v-for="item in order.items" :key="item.id" class="flex items-center gap-4 py-4">
            <img :src="item.image" class="h-20 w-20 rounded-2xl object-cover" />
            <div class="flex-1">
              <p class="font-semibold text-secondary">{{ item.name }}</p>
              <p class="text-xs text-muted">SKU {{ item.sku }}</p>
            </div>
            <p class="text-sm font-semibold text-secondary">{{ item.price }}</p>
          </div>
        </div>
      </div>
      <div class="space-y-4">
        <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
          <h3 class="text-lg font-semibold text-secondary">Shipping</h3>
          <p class="mt-2 text-sm text-secondary">
            {{ order.shipping.name }}<br />
            {{ order.shipping.address }}
          </p>
        </div>
        <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
          <h3 class="text-lg font-semibold text-secondary">Fulfilment</h3>
          <p class="text-sm text-muted">Carrier: {{ order.carrier }}</p>
          <p class="text-sm text-muted">Tracking: {{ order.tracking }}</p>
        </div>
      </div>
    </div>
    <Modal :open="showRefund" @close="showRefund = false">
      <h3 class="text-xl font-semibold text-secondary">Refund order</h3>
      <p class="text-sm text-muted">Amount refundable: {{ order.summary.total }}</p>
      <textarea placeholder="Reason" class="mt-4 w-full rounded-2xl border border-gray-200 px-4 py-3"></textarea>
      <div class="mt-4 flex gap-3">
        <button class="btn-ghost flex-1" @click="showRefund = false">Cancel</button>
        <button class="btn-secondary flex-1">Confirm refund</button>
      </div>
    </Modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Modal from '@/components/Modal.vue'

const showRefund = ref(false)
const order = {
  id: 'JW-10923',
  carrier: 'Blue Dart',
  tracking: 'BDX778213',
  items: [
    { id: 1, name: 'Aurora Halo Ring', sku: 'JW-AR-01', price: '₹99,760', image: '/pexels-the-glorious-studio-3584518-10976653.jpg' },
  ],
  shipping: {
    name: 'Natasha Sharma',
    address: '22, Carmichael Road, Mumbai 400026',
  },
  summary: { total: '₹1,24,500' },
}

const printLabel = () => window.print()
</script>

