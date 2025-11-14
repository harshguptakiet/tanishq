<template>
  <article class="container mx-auto space-y-6 px-4 py-10">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <p class="text-sm uppercase tracking-wide text-muted">{{ post.category }}</p>
      <h1 class="mt-2 text-4xl font-semibold text-secondary">{{ post.title }}</h1>
      <p class="text-sm text-muted">Published {{ post.publishedAt }}</p>
    </div>
    <img :src="post.image" :alt="post.title" class="w-full rounded-3xl object-cover" />
    <div class="prose max-w-none prose-headings:text-secondary prose-p:text-muted prose-lg">
      <p v-for="paragraph in post.content" :key="paragraph">{{ paragraph }}</p>
    </div>
  </article>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useBlogStore } from '@/stores/useBlogStore'

const route = useRoute()
const blogStore = useBlogStore()
const post = ref({
  category: 'Craftsmanship',
  title: 'Inside the atelier',
  publishedAt: '12 Nov 2025',
  image: '/pexels-danielle-de-angelis-1477621-2849742.jpg',
  content: [
    'We travel across Jaipur, Coimbatore, and Surat to source hand-cut stones and ethically sourced gold.',
    'Each piece is touched by 18 pairs of hands from CAD design to final polish. Our artisans specialise in jadau, kundan, and modern invisible settings.',
  ],
})

onMounted(async () => {
  const slug = route.params.slug
  const data = await blogStore.fetchBySlug(slug)
  if (data) post.value = data
})
</script>

