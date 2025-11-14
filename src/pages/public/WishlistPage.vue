<template>
  <div class="container mx-auto space-y-6 px-4 py-10">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="section-title">Wishlist</h1>
      <p class="text-sm text-muted">Synced with your account for quick checkout.</p>
    </div>
    <div v-if="!wishlistStore.items.length" class="rounded-2xl border border-dashed border-gray-200 p-10 text-center">
      <p class="text-lg font-semibold text-secondary">No saved designs yet.</p>
      <RouterLink to="/categories" class="btn-primary mt-4 inline-flex">Browse favourites</RouterLink>
    </div>
    <div v-else class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <ProductCard v-for="product in wishlistStore.items" :key="product.id" :product="product" />
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'
import { useWishlistStore } from '@/stores/useWishlistStore'

const wishlistStore = useWishlistStore()
</script>

