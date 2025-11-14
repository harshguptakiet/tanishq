<template>
  <div class="relative overflow-hidden rounded-3xl bg-secondary text-white">
    <div
      v-for="(banner, index) in banners"
      :key="banner.id"
      class="absolute inset-0 transition duration-700"
      :class="index === activeIndex ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'"
    >
      <div class="grid gap-6 px-6 py-10 lg:grid-cols-2 lg:items-center lg:px-12">
        <div class="space-y-4">
          <p class="badge bg-white/10 text-white">{{ banner.tagline }}</p>
          <h2 class="text-4xl font-bold">{{ banner.title }}</h2>
          <p class="text-white/80">{{ banner.subtitle }}</p>
          <div class="flex flex-wrap gap-3">
            <RouterLink :to="banner.ctaLink" class="btn-primary">{{ banner.ctaLabel }}</RouterLink>
            <RouterLink :to="banner.secondaryLink" class="btn-ghost border-white/40 text-white hover:bg-white/10">
              {{ banner.secondaryLabel }}
            </RouterLink>
          </div>
        </div>
        <img :src="banner.image" :alt="banner.title" class="rounded-2xl object-cover shadow-2xl" loading="lazy" />
      </div>
    </div>
    <div class="relative z-10 flex items-center justify-center gap-2 pb-4">
      <button
        v-for="(banner, index) in banners"
        :key="banner.id"
        class="h-2 w-8 rounded-full transition"
        :class="index === activeIndex ? 'bg-white' : 'bg-white/40'"
        @click="activeIndex = index"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  banners: {
    type: Array,
    default: () => [],
  },
  interval: {
    type: Number,
    default: 5000,
  },
})

const activeIndex = ref(0)
let timer = null

const nextSlide = () => {
  activeIndex.value = (activeIndex.value + 1) % props.banners.length
}

onMounted(() => {
  if (props.banners.length > 1) {
    timer = setInterval(nextSlide, props.interval)
  }
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

