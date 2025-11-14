<template>
  <div class="container mx-auto space-y-6 px-4 py-10">
    <div class="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <h1 class="section-title">Address book</h1>
        <p class="text-sm text-muted">Store multiple addresses for faster checkout.</p>
      </div>
      <button class="btn-primary" @click="showForm = !showForm">{{ showForm ? 'Close' : 'Add address' }}</button>
    </div>
    <div v-if="showForm" class="rounded-3xl border border-dashed border-primary-200 bg-primary-50/40 p-6">
      <form class="grid gap-4 md:grid-cols-2">
        <input placeholder="Full name" class="rounded-2xl border border-gray-200 px-4 py-3" />
        <input placeholder="Phone" class="rounded-2xl border border-gray-200 px-4 py-3" />
        <input placeholder="Address line 1" class="rounded-2xl border border-gray-200 px-4 py-3 md:col-span-2" />
        <input placeholder="City" class="rounded-2xl border border-gray-200 px-4 py-3" />
        <input placeholder="State" class="rounded-2xl border border-gray-200 px-4 py-3" />
        <input placeholder="PIN" class="rounded-2xl border border-gray-200 px-4 py-3" />
        <button type="button" class="btn-primary md:col-span-2">Save address</button>
      </form>
    </div>
    <div class="grid gap-6 md:grid-cols-2">
      <article v-for="address in addresses" :key="address.id" class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-muted">{{ address.type }}</p>
            <h3 class="text-xl font-semibold text-secondary">{{ address.name }}</h3>
          </div>
          <button class="btn-ghost">Edit</button>
        </div>
        <p class="mt-3 text-sm text-secondary">
          {{ address.line1 }}<br />
          {{ address.city }}, {{ address.state }} - {{ address.pin }}
        </p>
      </article>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const showForm = ref(false)
const addresses = ref([
  { id: 1, name: 'Natasha Sharma', type: 'Primary', line1: '22, Carmichael Road', city: 'Mumbai', state: 'MH', pin: '400026' },
  { id: 2, name: 'Studio JWELLERY', type: 'Office', line1: 'Ulsoor Road', city: 'Bengaluru', state: 'KA', pin: '560042' },
])
</script>

