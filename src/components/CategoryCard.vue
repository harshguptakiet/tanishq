<template>
  <RouterLink
    :to="`/categories?slug=${category.slug}`"
    class="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-card"
  >
    <img
      :src="category.image"
      :alt="category.name"
      loading="lazy"
      class="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
    />
    <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
    <div class="absolute inset-x-0 bottom-0 p-4 text-white">
      <p class="text-sm uppercase tracking-wide text-white/80">{{ category.count }} styles</p>
      <h3 class="text-2xl font-semibold">{{ category.name }}</h3>
    </div>
  </RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  category: {
    type: Object,
    required: true,
  },
})
</script>

