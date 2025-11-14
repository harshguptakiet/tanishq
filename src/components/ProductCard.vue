<template>
  <!-- Image card only; text sits outside, matching reference -->
  <div class="group flex h-full flex-col transform-gpu transition-transform duration-700 ease-out hover:-translate-x-1">
    <!-- Image block (full-bleed cover) -->
    <div class="relative aspect-square overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md hover:ring-1 hover:ring-black/20">
      <!-- Primary image -->
      <img
        :src="product.image"
        :alt="product.name"
        loading="lazy"
        class="absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:-translate-x-2 group-hover:scale-105"
      />
      <!-- Secondary image (slides in from right on hover) -->
      <img
        :src="secondImage"
        :alt="product.name + ' alternate view'"
        loading="lazy"
        class="absolute inset-0 h-full w-full translate-x-full object-cover opacity-0 transition-all duration-700 ease-in-out delay-150 group-hover:translate-x-0 group-hover:opacity-100"
      />
      <!-- Minimal white border appears first on hover -->
      <div class="pointer-events-none absolute inset-0 z-10 box-border rounded-xl border-8 border-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"></div>
      <!-- Wishlist icon without circular background -->
      <button
        class="absolute right-3 top-3 z-20 text-brand-700 hover:text-primary-600"
        @click="toggleWishlist(product)"
        :aria-label="isWishlisted(product.id) ? 'Remove from wishlist' : 'Add to wishlist'"
      >
        <span class="material-symbols-outlined text-[24px]" :class="isWishlisted(product.id) ? 'text-red-600' : 'text-brand-700'">favorite</span>
        <span class="sr-only">Wishlist</span>
      </button>
    </div>
    <!-- Details outside the image card -->
    <RouterLink :to="`/product/${product.id}`" class="mt-3 line-clamp-2 text-[17px] font-semibold leading-tight text-secondary hover:text-brand-700">
      {{ product.name }}
    </RouterLink>
    <div class="mt-1 flex items-baseline gap-3">
      <p class="text-xl font-bold tracking-tight text-secondary">₹ {{ formatPrice(product.price) }}</p>
      <p v-if="lowStockMessage" class="text-xs font-medium text-red-600">{{ lowStockMessage }}</p>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { computed } from 'vue'
import { formatPrice } from '@/utils/formatPrice'
import { useCartStore } from '@/stores/useCartStore'
import { useWishlistStore } from '@/stores/useWishlistStore'
import { useUiStore } from '@/stores/useUiStore'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const uiStore = useUiStore()

const handleAddToCart = () => {
  cartStore.addToCart(props.product)
  uiStore.toast('Added to cart')
}

const toggleWishlist = (product) => {
  wishlistStore.toggleWishlist(product)
}
const isWishlisted = (id) => wishlistStore.isWishlisted(id)

// Low stock messaging heuristic
const lowStockMessage = (() => {
  const stock = props.product?.stock
  if (stock === undefined || stock === null) return ''
  if (stock <= 1) return 'Only 1 left!'
  if (stock <= 3) return `Only ${stock} left!`
  return ''
})()

// Determine secondary image: prefer product.image2 then images[1], else fallback local asset
const secondImage = computed(() => props.product?.image2 || props.product?.images?.[1] || '/pexels-the-glorious-studio-3584518-12026051.jpg')

// Removed bottom action bar per updated design
</script>

