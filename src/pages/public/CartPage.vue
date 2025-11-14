<template>
  <div class="container mx-auto grid gap-8 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_360px]">
    <section class="space-y-4">
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
        <h1 class="section-title">Shopping cart</h1>
        <p class="text-sm text-muted">{{ cartStore.totalItems }} items</p>
      </div>
      <div v-if="!cartStore.items.length" class="rounded-2xl border border-dashed border-gray-200 p-10 text-center">
        <p class="text-lg font-semibold text-secondary">Your cart is empty</p>
        <RouterLink to="/categories" class="btn-primary mt-4 inline-flex">Discover collections</RouterLink>
      </div>
      <div v-else class="space-y-4">
        <article v-for="item in cartStore.items" :key="item.id" class="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div class="flex gap-4">
            <img :src="item.image" :alt="item.name" class="h-24 w-24 rounded-2xl object-cover" />
            <div class="flex-1">
              <div class="flex items-start justify-between">
                <div>
                  <p class="text-sm uppercase tracking-wide text-muted">{{ item.category }}</p>
                  <h3 class="text-xl font-semibold text-secondary">{{ item.name }}</h3>
                  <p class="text-xs text-muted">SKU {{ item.sku }}</p>
                </div>
                <button class="text-sm text-muted" @click="cartStore.removeItem(item.id)">Remove</button>
              </div>
              <div class="mt-4 flex items-center gap-3">
                <label class="text-sm text-muted">Qty</label>
                <input
                  type="number"
                  min="1"
                  :value="item.quantity"
                  class="w-20 rounded-full border border-gray-200 px-3 py-1 text-center"
                  @input="cartStore.updateQuantity(item.id, parseInt($event.target.value, 10))"
                />
                <p class="ml-auto text-lg font-semibold text-secondary">{{ formatPrice(item.price * item.quantity) }}</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
    <aside class="space-y-4">
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
        <h3 class="text-lg font-semibold text-secondary">Order summary</h3>
        <div class="mt-4 space-y-3 text-sm">
          <div class="flex justify-between text-muted">
            <span>Subtotal</span>
            <span>{{ cartStore.formattedSubtotal }}</span>
          </div>
          <div class="flex justify-between text-muted">
            <span>Shipping</span>
            <span>Complimentary</span>
          </div>
          <div class="flex justify-between text-muted">
            <span>Taxes</span>
            <span>Included</span>
          </div>
          <hr class="border-dashed border-gray-200" />
          <div class="flex justify-between text-base font-semibold text-secondary">
            <span>Total</span>
            <span>{{ cartStore.formattedSubtotal }}</span>
          </div>
        </div>
        <button class="btn-primary mt-6 w-full" :disabled="!cartStore.items.length" @click="goToCheckout">
          Proceed to checkout
        </button>
      </div>
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
        <p class="text-sm font-semibold text-secondary">Apply coupon</p>
        <div class="mt-3 flex gap-2">
          <input v-model="couponCode" type="text" placeholder="GOLD10" class="flex-1 rounded-full border border-gray-200 px-4 py-2" />
          <button class="btn-secondary" @click="applyCoupon">Apply</button>
        </div>
        <p v-if="cartStore.coupon" class="mt-2 text-xs text-green-600">Applied {{ cartStore.coupon.code }}</p>
      </div>
    </aside>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/useCartStore'
import { formatPrice } from '@/utils/formatPrice'

const cartStore = useCartStore()
const router = useRouter()
const couponCode = ref('')

const applyCoupon = async () => {
  if (!couponCode.value) return
  try {
    await cartStore.applyCoupon(couponCode.value)
    couponCode.value = ''
  } catch (error) {
    console.warn(error)
  }
}

const goToCheckout = () => {
  router.push({ name: 'checkout' })
}
</script>

