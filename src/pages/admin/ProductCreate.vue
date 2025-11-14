<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <h1 class="text-2xl font-semibold text-secondary">Create product</h1>
        <p class="text-sm text-muted">Structured tabs ensure clean data capture.</p>
      </div>
      <div class="flex gap-3">
        <RouterLink to="/admin/products" class="btn-ghost">Discard</RouterLink>
        <button class="btn-primary">Publish</button>
      </div>
    </div>
    <Tabs v-model="activeTab" :tabs="tabs">
      <template #default="{ activeIndex }">
        <div v-if="activeIndex === 0" class="grid gap-4 md:grid-cols-2">
          <input placeholder="Product title" class="rounded-2xl border border-gray-200 px-4 py-3" />
          <input placeholder="SKU" class="rounded-2xl border border-gray-200 px-4 py-3" />
          <textarea placeholder="Description" class="md:col-span-2 rounded-2xl border border-gray-200 px-4 py-3"></textarea>
        </div>
        <div v-else-if="activeIndex === 1">
          <ImageUploader v-model="media" />
        </div>
        <div v-else-if="activeIndex === 2">
          <div class="space-y-3">
            <label class="flex items-center gap-3 rounded-2xl border border-gray-100 p-4">
              <input type="text" placeholder="Metal type" class="flex-1" />
              <input type="number" placeholder="Weight (g)" class="w-32 rounded-2xl border border-gray-200 px-3 py-2" />
            </label>
          </div>
        </div>
        <div v-else-if="activeIndex === 3">
          <div class="space-y-3">
            <label class="flex items-center gap-3 rounded-2xl border border-gray-100 p-4">
              <input type="text" placeholder="Stone type" class="flex-1" />
              <input type="number" placeholder="Carat" class="w-32 rounded-2xl border border-gray-200 px-3 py-2" />
            </label>
          </div>
        </div>
        <div v-else-if="activeIndex === 4" class="space-y-4">
          <label class="flex items-center justify-between rounded-2xl border border-gray-100 p-4">
            <div>
              <p class="font-semibold text-secondary">Auto pricing</p>
              <p class="text-sm text-muted">Uses live metal rates</p>
            </div>
            <input type="checkbox" checked />
          </label>
          <PriceBreakdown :breakdown="breakdown" />
        </div>
        <div v-else-if="activeIndex === 5" class="grid gap-4 md:grid-cols-2">
          <input placeholder="Inventory units" type="number" class="rounded-2xl border border-gray-200 px-4 py-3" />
          <input placeholder="Reorder point" type="number" class="rounded-2xl border border-gray-200 px-4 py-3" />
        </div>
        <div v-else-if="activeIndex === 6" class="grid gap-4">
          <input placeholder="Meta title" class="rounded-2xl border border-gray-200 px-4 py-3" />
          <textarea placeholder="Meta description" class="rounded-2xl border border-gray-200 px-4 py-3"></textarea>
        </div>
      </template>
    </Tabs>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import Tabs from '@/components/Tabs.vue'
import ImageUploader from '@/components/ImageUploader.vue'
import PriceBreakdown from '@/components/PriceBreakdown.vue'

const tabs = ['Basic info', 'Media', 'Metal components', 'Stone details', 'Pricing', 'Inventory', 'SEO']
const activeTab = ref(0)
const media = ref([])
const breakdown = [
  { label: 'Gold (18K)', amount: 42000 },
  { label: 'Stones', amount: 28000 },
  { label: 'Making', amount: 11000 },
  { label: 'GST', amount: 2400 },
]
</script>

