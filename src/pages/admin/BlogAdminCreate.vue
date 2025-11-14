<template>
  <div class="space-y-6">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="text-2xl font-semibold text-secondary">Create blog post</h1>
      <p class="text-sm text-muted">Use WYSIWYG editor with cover image upload.</p>
    </div>
    <div class="grid gap-6 lg:grid-cols-3">
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card lg:col-span-2 space-y-4">
        <input placeholder="Headline" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
        <textarea placeholder="Excerpt" class="w-full rounded-2xl border border-gray-200 px-4 py-3"></textarea>
        <div contenteditable class="min-h-[300px] rounded-3xl border border-gray-100 px-4 py-3">Start writing...</div>
      </div>
      <div class="space-y-4">
        <ImageUploader v-model="images" />
        <button class="btn-primary w-full">Publish</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ImageUploader from '@/components/ImageUploader.vue'

const images = ref([])
</script>

