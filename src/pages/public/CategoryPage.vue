<template>
  <div class="container mx-auto grid gap-10 px-4 py-10 lg:grid-cols-[280px_minmax(0,1fr)]">
    <aside class="space-y-8 rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <h3 class="font-semibold text-secondary">Price range</h3>
        <div class="mt-4 space-y-2">
          <label class="text-sm text-muted">Min (₹)</label>
          <input type="number" v-model.number="filters.price[0]" class="input w-full rounded-2xl" />
          <label class="text-sm text-muted">Max (₹)</label>
          <input type="number" v-model.number="filters.price[1]" class="input w-full rounded-2xl" />
        </div>
      </div>
      <div>
        <h3 class="font-semibold text-secondary">Metal type</h3>
        <div class="mt-3 space-y-2">
          <label v-for="metal in metalTypes" :key="metal" class="flex items-center gap-2 text-sm text-muted">
            <input type="checkbox" :value="metal" v-model="filters.metal" class="text-primary-600" />
            {{ metal }}
          </label>
        </div>
      </div>
      <div>
        <h3 class="font-semibold text-secondary">Purity</h3>
        <div class="mt-3 space-y-2">
          <label v-for="purity in purities" :key="purity" class="flex items-center gap-2 text-sm text-muted">
            <input type="checkbox" :value="purity" v-model="filters.purity" />
            {{ purity }}
          </label>
        </div>
      </div>
      <button class="btn-primary w-full" @click="applyFilters">Apply filters</button>
      <button class="btn-ghost w-full" @click="resetFilters">Reset</button>
    </aside>

    <section class="space-y-6">
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
        <div class="flex flex-wrap items-center gap-4">
          <div>
            <p class="text-xs uppercase tracking-wide text-muted">{{ productStore.totalProducts }} styles</p>
            <h1 class="text-3xl font-semibold text-secondary">Curated category</h1>
          </div>
          <div class="ml-auto flex items-center gap-3">
            <label class="text-sm text-muted">Sort by</label>
            <select v-model="filters.sort" class="rounded-full border border-gray-200 px-4 py-2 text-sm focus:border-primary-500">
              <option value="trending">Trending</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="new">New arrivals</option>
            </select>
          </div>
        </div>
      </div>

      <ProductGrid :products="productStore.items" :loading="productStore.loading">
        <template #footer>
          <Pagination v-model:page="page" :total-pages="5" />
        </template>
      </ProductGrid>
    </section>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref, watch } from 'vue'
import ProductGrid from '@/components/ProductGrid.vue'
import Pagination from '@/components/Pagination.vue'
import { useProductStore } from '@/stores/useProductStore'

const productStore = useProductStore()
const page = ref(1)

const filters = reactive({
  price: [0, 250000],
  metal: [],
  purity: [],
  sort: 'trending',
})

const metalTypes = ['Yellow Gold', 'Rose Gold', 'White Gold', 'Platinum', 'Silver']
const purities = ['22K', '18K', '14K', '925 Silver']

const applyFilters = () => {
  productStore.fetchProducts({ ...filters, page: page.value })
}

const resetFilters = () => {
  filters.price = [0, 250000]
  filters.metal = []
  filters.purity = []
  filters.sort = 'trending'
  applyFilters()
}

watch(page, () => applyFilters())

onMounted(() => {
  productStore.fetchProducts()
})
</script>

