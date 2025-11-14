<template>
  <div class="relative w-full max-w-[560px]">
    <label class="sr-only" for="search">Search</label>
    <input
      id="search"
      v-model="query"
      type="text"
      placeholder="Search for Gold Jewellery, Diamond Jewellery and more..."
      class="w-full rounded-full border border-gray-200 bg-white pl-11 pr-14 py-2.5 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
      @input="handleInput"
      @keyup.enter="submitSearch"
    />
    <!-- left search icon -->
    <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
      <span class="material-symbols-outlined text-2xl">search</span>
    </span>
    <!-- right mic icon only -->
    <span class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
      <span class="material-symbols-outlined text-2xl">mic</span>
    </span>
    <div
      v-if="showDropdown"
      class="absolute left-0 right-0 top-full z-20 mt-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-2xl"
    >
      <p class="text-xs uppercase tracking-wide text-muted">Top matches</p>
      <ul class="mt-3 space-y-2">
        <li
          v-for="item in suggestions"
          :key="item.id"
          class="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-gray-50"
        >
          <RouterLink
            :to="`/product/${item.id}`"
            class="flex flex-1 items-center gap-3 text-sm text-secondary"
            @click="reset"
          >
            <img :src="item.image" :alt="item.name" class="h-10 w-10 rounded-lg object-cover" />
            <div>
              <p class="font-medium">{{ item.name }}</p>
              <p class="text-xs text-muted">SKU {{ item.sku }}</p>
            </div>
          </RouterLink>
          <span class="text-sm font-semibold text-primary-600">{{ formatPrice(item.price) }}</span>
        </li>
      </ul>
      <RouterLink
        :to="`/search?q=${query}`"
        class="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-primary-50 py-2 text-sm font-semibold text-primary-700"
        @click="reset"
      >
        View all results
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { debounce } from '@/utils/debounce'
import { formatPrice } from '@/utils/formatPrice'
import { useProductStore } from '@/stores/useProductStore'

const productStore = useProductStore()
const router = useRouter()

const query = ref('')
const suggestions = ref([])
const showDropdown = computed(() => query.value.length > 1 && suggestions.value.length)

const performSearch = debounce(async () => {
  if (!query.value) {
    suggestions.value = []
    return
  }
  const results = await productStore.fetchProducts({ q: query.value, limit: 5 })
  suggestions.value = results.slice(0, 5)
}, 300)

const handleInput = () => {
  performSearch()
}

const reset = () => {
  query.value = ''
  suggestions.value = []
}

const submitSearch = () => {
  if (!query.value) return
  router.push({ name: 'search', query: { q: query.value } })
  reset()
}
</script>

