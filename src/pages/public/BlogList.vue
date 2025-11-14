<template>
  <div class="container mx-auto space-y-8 px-4 py-10">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="section-title">JWELLERY Journal</h1>
      <p class="text-sm text-muted">Craftsmanship deep dives, styling edits, heritage stories.</p>
      <div class="mt-4 flex flex-wrap gap-3">
        <button
          v-for="tag in tags"
          :key="tag"
          class="rounded-full px-4 py-2 text-sm"
          :class="activeTag === tag ? 'bg-primary-500 text-white' : 'bg-gray-100 text-muted'"
          @click="activeTag = tag"
        >
          {{ tag }}
        </button>
      </div>
    </div>
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="post in filteredPosts"
        :key="post.id"
        class="rounded-3xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
      >
        <img :src="post.image" :alt="post.title" class="h-48 w-full rounded-t-3xl object-cover" />
        <div class="space-y-3 p-5">
          <p class="text-xs uppercase tracking-wide text-muted">{{ post.category }}</p>
          <RouterLink :to="`/blogs/${post.slug}`" class="block text-xl font-semibold text-secondary">
            {{ post.title }}
          </RouterLink>
          <p class="text-sm text-muted line-clamp-3">{{ post.excerpt }}</p>
          <button class="text-sm font-semibold text-primary-600">Read story →</button>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useBlogStore } from '@/stores/useBlogStore'

const blogStore = useBlogStore()
const activeTag = ref('All')

const tags = ['All', 'Craftsmanship', 'Styling', 'Sustainability', 'Heritage']

const filteredPosts = computed(() => {
  if (activeTag.value === 'All') return blogStore.posts
  return blogStore.posts.filter((post) => post.category === activeTag.value)
})

onMounted(() => {
  blogStore.fetchPosts()
})
</script>

