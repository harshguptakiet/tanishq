<template>
  <nav class="border-t border-b border-gray-100 bg-white/95 backdrop-blur">
    <div class="container mx-auto flex items-center px-4 py-2">
      <!-- Mobile menu button -->
      <button
        class="mr-2 flex items-center rounded-full border border-gray-200 p-2 lg:hidden"
        aria-label="Open categories"
        @click="drawerOpen = true"
      >
        <span class="material-symbols-outlined text-2xl text-brand-700">menu</span>
      </button>
      <!-- Scrollable icon row -->
      <div class="flex flex-1 items-center gap-7 overflow-x-auto scroll-smooth px-1 py-1 lg:justify-center" :class="'no-scrollbar'">
        <RouterLink
          v-for="item in categories"
          :key="item.label"
          :to="item.to"
          class="group flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-2 py-1.5 text-[15px] font-medium tracking-tight text-secondary transition hover:text-brand-700"
        >
          <span class="material-symbols-outlined text-[26px] text-brand-700 transition group-hover:scale-110">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>
  </nav>

  <!-- Mobile drawer with full category list -->
  <Drawer :open="drawerOpen" @close="drawerOpen = false">
    <h3 class="mb-4 text-lg font-semibold text-secondary">Browse Categories</h3>
    <ul class="space-y-2">
      <li v-for="item in categories" :key="item.label">
        <RouterLink
          :to="item.to"
          class="flex items-center gap-3 rounded-xl px-3 py-2 text-secondary hover:bg-primary-50 hover:text-brand-700"
          @click="drawerOpen = false"
        >
          <span class="material-symbols-outlined text-2xl text-brand-700">{{ item.icon }}</span>
          <span class="font-medium">{{ item.label }}</span>
        </RouterLink>
      </li>
    </ul>
  </Drawer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Drawer from './Drawer.vue'
import { ref } from 'vue'

// Emit kept for compatibility if parent listens (no longer used here)
defineEmits(['book-appointment'])

// Route intents kept generic to preserve existing logic
const drawerOpen = ref(false)


const categories = [
  { label: 'All Jewellery', to: '/', icon: 'style' },
  { label: 'Gold', to: '/', icon: 'workspace_premium' },
  { label: 'Diamond', to: '/', icon: 'diamond' },
  { label: 'Earrings', to: '/', icon: 'earbuds' },
  { label: 'Rings', to: '/', icon: 'circle' },
  { label: 'Daily Wear', to: '/', icon: 'checkroom' },
  { label: 'Collections', to: '/', icon: 'collections_bookmark' },
  { label: 'Wedding', to: '/', icon: 'volunteer_activism' },
  { label: 'Gifting', to: '/', icon: 'card_giftcard' },
  { label: 'More', to: '/', icon: 'more_horiz' },
]
</script>

