<template>
  <div class="container mx-auto grid gap-10 px-4 py-10 lg:grid-cols-2">
    <div class="grid gap-4 lg:grid-rows-[auto_1fr]">
      <div class="relative overflow-hidden rounded-3xl bg-gray-100">
        <img :src="activeImage" :alt="product.name" class="h-full w-full object-cover" />
        <button class="absolute right-4 top-4 rounded-full bg-white/80 px-4 py-2 text-sm" @click="toggleWishlist(product)">
          {{ isWishlisted(product.id) ? '♥ Saved' : '♡ Save' }}
        </button>
      </div>
      <div class="flex gap-3 overflow-x-auto">
        <button
          v-for="image in product.images"
          :key="image"
          class="h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl border"
          :class="activeImage === image ? 'border-primary-400' : 'border-transparent'"
          @click="activeImage = image"
        >
          <img :src="image" :alt="product.name" class="h-full w-full object-cover" />
        </button>
      </div>
    </div>
    <div class="space-y-6">
      <div>
        <p class="text-xs uppercase tracking-wide text-muted">{{ product.category }}</p>
        <h1 class="text-4xl font-semibold text-secondary">{{ product.name }}</h1>
        <p class="text-sm text-muted">SKU {{ product.sku }}</p>
      </div>
      <PriceBreakdown :breakdown="priceBreakdown">
        <p class="mt-4 text-xs text-muted">
          Metal weight auto-updated daily with live bullion rates. Includes hallmarking & lifetime maintenance.
        </p>
      </PriceBreakdown>
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card space-y-4">
        <div class="flex items-center gap-4">
          <button class="btn-primary flex-1" @click="addToCart(product)">Add to cart</button>
          <button class="btn-secondary flex-1" @click="buyNow">Buy now</button>
        </div>
        <div class="flex items-center gap-3 text-xs text-muted">
          <span>Free insured shipping</span>
          <span> • </span>
          <span>14-day returns</span>
          <span> • </span>
          <span>Complimentary resizing</span>
        </div>
      </div>
      <Accordion :items="accordionItems" />
    </div>
  </div>
  <section class="container mx-auto px-4 pb-10">
    <h2 class="section-title mb-6">Related designs</h2>
    <ProductGrid :products="productStore.related" :loading="productStore.loading" />
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductGrid from '@/components/ProductGrid.vue'
import PriceBreakdown from '@/components/PriceBreakdown.vue'
import Accordion from '@/components/Accordion.vue'
import { useProductStore } from '@/stores/useProductStore'
import { useCartStore } from '@/stores/useCartStore'
import { useWishlistStore } from '@/stores/useWishlistStore'

const productStore = useProductStore()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()

const route = useRoute()
const router = useRouter()
const product = computed(() => productStore.selectedProduct || fallbackProduct)
const activeImage = ref(product.value.images[0])

const priceBreakdown = computed(() => [
  { label: 'Gold (18K, 7.2g)', amount: 38000 },
  { label: 'Diamond (VVS1, 0.75ct)', amount: 42000 },
  { label: 'Making charges', amount: 12000 },
  { label: 'GST (3%)', amount: 2760 },
  { label: 'Discount', amount: -2000 },
])

const accordionItems = [
  { title: 'Description', content: 'Inspired by Art Deco arches with conflict-free diamonds.' },
  { title: 'Specifications', content: '18K gold | IGI certified diamonds | BIS hallmarking' },
  { title: 'Care', content: 'Store separately, wipe with lint-free cloth, avoid harsh chemicals.' },
]

const addToCart = (product) => cartStore.addToCart(product)
const toggleWishlist = (product) => wishlistStore.toggleWishlist(product)
const isWishlisted = (id) => wishlistStore.isWishlisted(id)

const buyNow = () => {
  addToCart(product.value)
  router.push({ name: 'checkout' })
}

const fallbackProduct = {
  id: 1,
  name: 'Aurora Halo Ring',
  price: 99760,
  sku: 'JW-AR-01',
  category: 'Rings',
  images: [
    '/pexels-the-glorious-studio-3584518-10976653.jpg',
    '/pexels-the-glorious-studio-3584518-12026054.jpg',
  ],
}

onMounted(async () => {
  const id = route.params.id
  await productStore.fetchProductById(id)
  activeImage.value = product.value.images?.[0] || fallbackProduct.images[0]
  productStore.fetchRelated(id)
})
</script>

