<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <h1 class="text-2xl font-semibold text-secondary">Edit product</h1>
        <p class="text-sm text-muted">SKU {{ product.sku }}</p>
      </div>
      <div class="flex gap-3">
        <button class="btn-ghost">Preview</button>
        <button class="btn-primary">Update</button>
      </div>
    </div>
    <Tabs v-model="activeTab" :tabs="tabs">
      <template #default="{ activeIndex }">
        <div v-if="activeIndex === 0" class="space-y-4">
          <input v-model="product.name" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
          <textarea v-model="product.description" class="w-full rounded-2xl border border-gray-200 px-4 py-3"></textarea>
        </div>
        <div v-else-if="activeIndex === 1">
          <ImageUploader v-model="product.images" />
        </div>
        <div v-else-if="activeIndex === 4">
          <PriceBreakdown :breakdown="product.breakdown" />
        </div>
        <div v-else>
          <p class="text-muted text-sm">Configuration coming soon.</p>
        </div>
      </template>
    </Tabs>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Tabs from '@/components/Tabs.vue'
import ImageUploader from '@/components/ImageUploader.vue'
import PriceBreakdown from '@/components/PriceBreakdown.vue'

const tabs = ['Basic info', 'Media', 'Metal components', 'Stone details', 'Pricing', 'Inventory', 'SEO']
const activeTab = ref(0)

const product = ref({
  name: 'Aurora Halo Ring',
  sku: 'JW-AR-01',
  description: 'Inspired by celestial arches with IGI certified diamonds.',
  images: [
    '/pexels-the-glorious-studio-3584518-10976653.jpg',
  ],
  breakdown: [
    { label: 'Gold', amount: 42000 },
    { label: 'Diamond', amount: 54000 },
    { label: 'Making', amount: 12000 },
    { label: 'GST', amount: 3240 },
  ],
})
</script>

