<template>
  <div>
    <div v-if="loading" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <SkeletonCard v-for="index in skeletonCount" :key="index" />
    </div>
    <div v-else-if="products.length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
    <div v-else class="rounded-2xl border border-dashed border-gray-200 p-10 text-center text-muted">
      <p class="text-lg font-semibold">No designs found for these filters.</p>
      <p class="text-sm">Reset filters or explore another category.</p>
    </div>
    <slot name="footer" />
  </div>
</template>

<script setup>
import ProductCard from './ProductCard.vue'
import SkeletonCard from './SkeletonCard.vue'

defineProps({
  products: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
  skeletonCount: {
    type: Number,
    default: 8,
  },
})
</script>

