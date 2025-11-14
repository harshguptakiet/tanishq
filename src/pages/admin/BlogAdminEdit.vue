<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <h1 class="text-2xl font-semibold text-secondary">Edit blog post</h1>
        <p class="text-sm text-muted">Slug: {{ post.slug }}</p>
      </div>
      <button class="btn-primary">Update</button>
    </div>
    <div class="grid gap-6 lg:grid-cols-3">
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card lg:col-span-2 space-y-4">
        <input v-model="post.title" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
        <textarea v-model="post.excerpt" class="w-full rounded-2xl border border-gray-200 px-4 py-3"></textarea>
        <div contenteditable class="min-h-[300px] rounded-3xl border border-gray-100 px-4 py-3" v-html="post.body"></div>
      </div>
      <div class="space-y-4">
        <ImageUploader v-model="post.images" />
        <label class="flex items-center gap-2 text-sm text-muted">
          <input type="checkbox" v-model="post.published" />
          Published
        </label>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ImageUploader from '@/components/ImageUploader.vue'

const post = ref({
  slug: 'jaipur-heritage',
  title: 'Jaipur heritage edit',
  excerpt: 'How meenakari meets modern silhouettes.',
  body: '<p>We collaborated with artisans from Johari bazaar...</p>',
  images: [],
  published: true,
})
</script>

