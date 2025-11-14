<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <h1 class="text-2xl font-semibold text-secondary">Edit coupon</h1>
        <p class="text-sm text-muted">{{ coupon.code }}</p>
      </div>
      <button class="btn-primary">Update</button>
    </div>
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <input v-model="coupon.value" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
      <label class="mt-4 flex items-center gap-2 text-sm text-muted">
        <input type="checkbox" v-model="coupon.active" />
        Active
      </label>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const coupon = ref({
  code: 'GOLD10',
  value: '10%',
  active: true,
})
</script>

