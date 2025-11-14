<template>
  <div class="container mx-auto space-y-6 px-4 py-10">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div class="flex flex-wrap items-center gap-4">
        <div>
          <p class="text-xs uppercase tracking-wide text-muted">Order ID</p>
          <h1 class="text-3xl font-semibold text-secondary">#{{ order.id }}</h1>
        </div>
        <div>
          <p class="text-xs uppercase tracking-wide text-muted">Status</p>
          <span class="badge bg-blue-100 text-blue-700">{{ order.status }}</span>
        </div>
        <div class="ml-auto flex gap-3">
          <button class="btn-ghost">Download invoice</button>
          <button class="btn-secondary">Request refund</button>
        </div>
      </div>
    </div>
    <div class="grid gap-6 lg:grid-cols-3">
      <article class="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
        <h2 class="text-xl font-semibold text-secondary">Items</h2>
        <div class="mt-4 divide-y divide-gray-100">
          <div v-for="item in order.items" :key="item.id" class="flex items-center gap-4 py-4">
            <img :src="item.image" :alt="item.name" class="h-20 w-20 rounded-2xl object-cover" />
            <div class="flex-1">
              <p class="font-semibold text-secondary">{{ item.name }}</p>
              <p class="text-xs text-muted">SKU {{ item.sku }}</p>
              <p class="text-xs text-muted">Qty {{ item.quantity }}</p>
            </div>
            <p class="text-sm font-semibold text-secondary">{{ item.price }}</p>
          </div>
        </div>
      </article>
      <aside class="space-y-4">
        <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
          <h3 class="text-lg font-semibold text-secondary">Shipping</h3>
          <p class="mt-2 text-sm text-secondary">
            {{ order.shipping.name }}<br />
            {{ order.shipping.address }}
          </p>
        </div>
        <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
          <h3 class="text-lg font-semibold text-secondary">Summary</h3>
          <div class="mt-4 space-y-2 text-sm text-muted">
            <div class="flex justify-between">
              <span>Subtotal</span>
              <span>{{ order.summary.subtotal }}</span>
            </div>
            <div class="flex justify-between">
              <span>Shipping</span>
              <span>{{ order.summary.shipping }}</span>
            </div>
            <div class="flex justify-between">
              <span>Taxes</span>
              <span>{{ order.summary.taxes }}</span>
            </div>
            <div class="flex justify-between font-semibold text-secondary">
              <span>Total</span>
              <span>{{ order.summary.total }}</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
const order = {
  id: 'JW-10923',
  status: 'Processing',
  items: [
    { id: 1, name: 'Aurora Halo Ring', sku: 'JW-AR-01', quantity: 1, price: '₹99,760', image: '/pexels-the-glorious-studio-3584518-10976653.jpg' },
    { id: 2, name: 'Zephyr Cuff', sku: 'JW-ZC-03', quantity: 1, price: '₹48,000', image: '/pexels-the-glorious-studio-3584518-10475792.jpg' },
  ],
  shipping: {
    name: 'Natasha Sharma',
    address: '22, Carmichael Road, Mumbai 400026',
  },
  summary: {
    subtotal: '₹1,47,760',
    shipping: 'Complimentary',
    taxes: 'Inclusive',
    total: '₹1,47,760',
  },
}
</script>

