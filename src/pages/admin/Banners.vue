<template>
  <div class="space-y-6">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold text-secondary">Banners</h1>
          <p class="text-sm text-muted">Manage hero carousel, timed campaigns, and drag order.</p>
        </div>
        <button class="btn-primary">Add banner</button>
      </div>
    </div>
    <div class="space-y-4">
      <article
        v-for="(banner, index) in banners"
        :key="banner.id"
        class="flex items-center gap-4 rounded-3xl border border-gray-100 bg-white p-4 shadow-sm"
        draggable="true"
        @dragstart="dragIndex = index"
        @drop.prevent="reorder(index)"
        @dragover.prevent
      >
        <img :src="banner.image" class="h-24 w-32 rounded-2xl object-cover" />
        <div class="flex-1">
          <p class="text-xs uppercase tracking-wide text-muted">{{ banner.type }}</p>
          <h3 class="text-lg font-semibold text-secondary">{{ banner.title }}</h3>
          <p class="text-sm text-muted">{{ banner.subtitle }}</p>
        </div>
        <span class="text-sm text-muted">{{ banner.schedule }}</span>
        <button class="btn-ghost">Edit</button>
      </article>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const banners = ref([
  { id: 1, title: 'Diwali couture', subtitle: 'Live until Nov 15', type: 'Carousel', schedule: '09 Nov - 15 Nov', image: '/pexels-dima-valkov-1186343-3266700.jpg' },
  { id: 2, title: 'Winter edit', subtitle: 'Timed banner', type: 'Timed', schedule: '20 Nov - 31 Dec', image: '/pexels-say-straight-1400349-2735970.jpg' },
])

const dragIndex = ref(null)
const reorder = (index) => {
  const moved = banners.value.splice(dragIndex.value, 1)[0]
  banners.value.splice(index, 0, moved)
}
</script>

