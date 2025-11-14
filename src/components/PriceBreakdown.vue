<template>
  <div class="rounded-2xl border border-gray-100 p-6 shadow-card">
    <h3 class="text-lg font-semibold text-secondary">Price Breakdown</h3>
    <div class="mt-4 space-y-3">
      <div v-for="item in breakdown" :key="item.label" class="flex items-center justify-between text-sm">
        <span class="text-muted">{{ item.label }}</span>
        <span class="font-medium text-secondary">{{ formatPrice(item.amount) }}</span>
      </div>
      <hr class="border-dashed border-gray-200" />
      <div class="flex items-center justify-between text-base font-semibold text-secondary">
        <span>Total</span>
        <span>{{ formatPrice(total) }}</span>
      </div>
    </div>
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatPrice } from '@/utils/formatPrice'

const props = defineProps({
  breakdown: {
    type: Array,
    default: () => [],
  },
})

const total = computed(() => props.breakdown.reduce((sum, item) => sum + item.amount, 0))
</script>

