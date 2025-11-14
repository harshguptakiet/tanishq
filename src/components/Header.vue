<template>
  <!-- Sticky top header (logo, search, icons) -->
  <header class="sticky top-0 z-40 bg-white/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/80">
    <div class="container mx-auto grid grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-3">
      <!-- Logo -->
      <RouterLink to="/" class="flex items-center font-display text-2xl font-semibold tracking-wide text-brand-700" aria-label="TANISHQ home">
        <span class="tracking-tight">TANISHQ</span>
      </RouterLink>
      <!-- Center search -->
      <div class="flex items-center justify-center">
        <div class="w-full max-w-[560px]"><SearchBar /></div>
      </div>
      <!-- Right icons -->
      <div class="hidden items-center gap-1 sm:flex">
        <RouterLink to="/" class="nav-icon" aria-label="Diamond"><span class="material-symbols-outlined">diamond</span></RouterLink>
        <RouterLink to="/" class="nav-icon" aria-label="Collections"><span class="material-symbols-outlined">storefront</span></RouterLink>
        <RouterLink to="/wishlist" class="nav-icon" aria-label="Wishlist"><span class="material-symbols-outlined">favorite</span></RouterLink>
        <!-- User dropdown -->
        <div class="relative" ref="userMenuRef">
          <button type="button" class="nav-icon" aria-label="Account menu" @click="userMenuOpen = !userMenuOpen">
            <span class="material-symbols-outlined">person</span>
          </button>

          <transition name="fade">
            <div
              v-if="userMenuOpen"
              class="absolute right-0 top-[calc(100%+10px)] z-50 w-64 rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.25)]"
            >
              <div class="mx-auto mb-3 h-1.5 w-14 rounded-full bg-brand-700/80"></div>
              <ul class="space-y-2">
                <li>
                  <button
                    type="button"
                    class="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-secondary hover:bg-primary-50 hover:text-brand-700"
                    @click="openLogin()"
                  >
                    <span class="material-symbols-outlined text-2xl text-brand-700">redeem</span>
                    <span class="font-medium">Log in / Sign up</span>
                  </button>
                </li>
                <li>
                  <a
                    href="mailto:support@jwellery.com"
                    class="flex items-center gap-3 rounded-xl px-3 py-2 text-secondary hover:bg-primary-50 hover:text-brand-700"
                    @click="userMenuOpen = false"
                  >
                    <span class="material-symbols-outlined text-2xl text-brand-700">chat_bubble</span>
                    <span class="font-medium">Contact Us</span>
                  </a>
                </li>
              </ul>
            </div>
          </transition>
        </div>
        <RouterLink to="/cart" class="relative nav-icon" aria-label="Cart">
          <span class="material-symbols-outlined">shopping_bag</span>
          <span v-if="cartStore.totalItems" class="absolute -right-1 -top-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary-500 px-1 text-[11px] font-semibold text-white">{{ cartStore.totalItems }}</span>
        </RouterLink>
      </div>
      <!-- Login Modal mount -->
      <LoginModal :open="showLogin" @close="closeLogin" />
    </div>

    <!-- Mobile actions row: show all buttons under search -->
    <div class="container mx-auto border-t border-gray-100 px-4 pb-3 pt-2 sm:hidden">
      <div class="flex items-center justify-between gap-2">
        <RouterLink to="/" class="nav-icon" aria-label="Diamond">
          <span class="material-symbols-outlined text-2xl">diamond</span>
        </RouterLink>
        <RouterLink to="/" class="nav-icon" aria-label="Collections">
          <span class="material-symbols-outlined text-2xl">storefront</span>
        </RouterLink>
        <RouterLink to="/wishlist" class="relative nav-icon" aria-label="Wishlist">
          <span class="material-symbols-outlined text-2xl">favorite</span>
          <span v-if="wishlistStore.items.length" class="absolute -right-1 -top-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary-500 px-1 text-[11px] font-semibold text-white">{{ wishlistStore.items.length }}</span>
        </RouterLink>
        <button type="button" class="nav-icon" aria-label="Account" @click="openLogin()">
          <span class="material-symbols-outlined text-2xl">person</span>
        </button>
        <RouterLink to="/cart" class="relative nav-icon" aria-label="Cart">
          <span class="material-symbols-outlined text-2xl">shopping_bag</span>
          <span v-if="cartStore.totalItems" class="absolute -right-1 -top-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary-500 px-1 text-[11px] font-semibold text-white">{{ cartStore.totalItems }}</span>
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import SearchBar from './SearchBar.vue'
import { useCartStore } from '@/stores/useCartStore'
import { onMounted, onBeforeUnmount, ref } from 'vue'
import LoginModal from '@/components/LoginModal.vue'
import { useWishlistStore } from '@/stores/useWishlistStore'

const cartStore = useCartStore()
const wishlistStore = useWishlistStore()

// Emitted for backwards compatibility; currently no child triggers it.
defineEmits(['book-appointment'])

// User menu state and outside click handling
const userMenuOpen = ref(false)
const userMenuRef = ref(null)
const showLogin = ref(false)

const onDocClick = (e) => {
  if (!userMenuRef.value) return
  const el = userMenuRef.value
  if (!el.contains(e.target)) userMenuOpen.value = false
}

const onEsc = (e) => {
  if (e.key === 'Escape') userMenuOpen.value = false
}

onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onEsc)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onEsc)
})

function openLogin() {
  userMenuOpen.value = false
  showLogin.value = true
}

function closeLogin() {
  showLogin.value = false
}
</script>

