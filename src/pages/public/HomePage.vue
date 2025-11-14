<template>
  <div class="bg-white">
    <!-- Breadcrumb -->
    <nav class="container mx-auto px-4 pt-6 text-sm text-muted">
      <RouterLink to="/" class="hover:text-secondary">Home</RouterLink>
      <span class="mx-2">›</span>
      <span class="text-secondary">All Jewellery</span>
    </nav>

    <!-- Page title -->
    <section class="container mx-auto px-4 py-6">
      <h1 class="text-center font-display text-4xl font-bold text-secondary">All Jewellery</h1>
    </section>

    <!-- Kt quick categories with images from /public/purity (responsive) -->
    <section class="container mx-auto px-4 pb-8">
      <!-- Mobile: horizontal scroll; md+: 3-column grid -->
      <div class="no-scrollbar -mx-2 flex gap-4 overflow-x-auto px-2 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible">
        <div
          v-for="kt in ktCards"
          :key="kt.label"
          class="flex shrink-0 flex-col items-center text-center md:shrink"
        >
          <button
            class="group h-28 w-28 overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:shadow-md sm:h-32 sm:w-32 md:h-40 md:w-40 lg:h-44 lg:w-44 md:rounded-xl"
            @click="applyPurity(kt.filter)"
            :aria-label="kt.label + ' purity filter'"
          >
            <img :src="kt.image" :alt="kt.label + ' Gold Purity'" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
          <div class="mt-2">
            <div class="text-secondary text-sm font-semibold sm:text-base">{{ kt.label }}</div>
            <div class="text-[11px] font-medium text-muted sm:text-xs">Gold Purity</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Filter chips + sort bar -->
    <section class="container mx-auto px-4">
      <div class="rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
        <div class="flex flex-wrap items-center gap-3">
          <h2 class="text-xl font-semibold text-secondary">All Jewellery</h2>
          <span class="text-sm text-muted">({{ productStore.totalProducts }} results)</span>

          <div class="ml-auto flex items-center gap-3">
            <button class="rounded-full border border-gray-200 px-4 py-2 text-sm" @click="showFilter = true">
              Filter
            </button>
            <div class="hidden w-px self-stretch bg-gray-200 md:block" />
            <label class="text-sm text-muted">Sort By:</label>
            <select v-model="productStore.filters.sort" class="rounded-full border border-gray-200 px-4 py-2 text-sm">
              <option value="trending">Best Matches</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="new">New Arrivals</option>
            </select>
          </div>
        </div>

        <!-- chips row -->
        <div class="mt-4 flex flex-wrap gap-2">
          <button
            v-for="chip in chips"
            :key="chip.label"
            class="rounded-full border px-4 py-1.5 text-sm"
            :class="chip.active ? 'border-primary-300 bg-primary-50 text-primary-700' : 'border-gray-200 text-secondary hover:bg-gray-50'"
            @click="toggleChip(chip)"
          >
            {{ chip.label }}
          </button>
        </div>
      </div>
    </section>

    <!-- Product grid -->
    <section class="container mx-auto px-4 py-6">
      <ProductGrid :products="productStore.items" :loading="productStore.loading">
        <template #footer>
          <div class="mt-8 flex justify-center">
            <RouterLink to="/category" class="btn-ghost">See more filters</RouterLink>
          </div>
        </template>
      </ProductGrid>
    </section>

    <!-- Drawer for filters -->
    <Drawer :open="showFilter" @close="showFilter = false">
      <h3 class="text-lg font-semibold text-secondary">Filters</h3>
      <div class="mt-4 space-y-4">
        <div>
          <label class="text-sm text-muted">Price Min (₹)</label>
          <input type="number" v-model.number="priceRange[0]" class="input mt-1 w-full" />
        </div>
        <div>
          <label class="text-sm text-muted">Price Max (₹)</label>
          <input type="number" v-model.number="priceRange[1]" class="input mt-1 w-full" />
        </div>
        <div>
          <label class="text-sm text-muted">Purity</label>
          <div class="mt-2 flex flex-wrap gap-2">
            <button v-for="p in ['14K','18K','22K']" :key="p" @click="applyPurity(p)" class="rounded-full border border-gray-200 px-3 py-1 text-sm">
              {{ p }}
            </button>
          </div>
        </div>
        <button class="btn-primary w-full" @click="applyPrice">Apply</button>
      </div>
    </Drawer>
  </div>
  
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import ProductGrid from '@/components/ProductGrid.vue'
import Drawer from '@/components/Drawer.vue'
import { useProductStore } from '@/stores/useProductStore'

const productStore = useProductStore()

// Local UI state
const showFilter = ref(false)
const priceRange = ref([0, 250000])

// Chips approximating the demo screenshot
const chips = reactive([
  { key: 'price-25-50', label: '₹25,000 - ₹50,000', active: false, action: () => setPrice([25000, 50000]) },
  { key: 'gifts-him', label: 'Gifts For Him', active: false, action: () => {/* category/tag placeholder */} },
  { key: 'women', label: 'Women', active: false, action: () => {/* category/tag placeholder */} },
  { key: 'gold', label: 'Gold Jewellery', active: false, action: () => applyPurity('22K') },
])

// Purity cards using images from public/purity
const ktCards = [
  { label: '14 Kt', filter: '14K', image: '/purity/Screenshot 2025-11-14 172853.png' },
  { label: '18 Kt', filter: '18K', image: '/purity/Screenshot 2025-11-14 172940.png' },
  { label: '22 Kt', filter: '22K', image: '/purity/Screenshot 2025-11-14 173010.png' },
]

function setPrice([min, max]) {
  productStore.filters.price = [min, max]
  priceRange.value = [min, max]
  productStore.fetchProducts()
}

function toggleChip(chip) {
  chip.active = !chip.active
  if (chip.action) chip.action()
}

function applyPurity(p) {
  const list = new Set(productStore.filters.purity)
  list.clear()
  list.add(p)
  productStore.filters.purity = Array.from(list)
  productStore.fetchProducts()
}

function applyPrice() {
  productStore.filters.price = [...priceRange.value]
  productStore.fetchProducts()
  showFilter.value = false
}

onMounted(() => {
  productStore.fetchProducts()
})
</script>

