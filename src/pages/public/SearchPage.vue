<template>
  <div class="container mx-auto space-y-8 px-4 py-10">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
      <h1 class="section-title">Search results</h1>
      <p class="text-sm text-muted">Showing matches for “{{ query }}”</p>
      <SearchBar class="mt-4" />
    </div>
    <ProductGrid :products="productStore.items" :loading="productStore.loading" />
  </div>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import SearchBar from '@/components/SearchBar.vue'
import ProductGrid from '@/components/ProductGrid.vue'
import { useProductStore } from '@/stores/useProductStore'

const productStore = useProductStore()
const route = useRoute()
const query = computed(() => route.query.q || '')

const fetch = () => productStore.fetchProducts({ q: query.value })

watch(query, fetch)

onMounted(fetch)
</script>

