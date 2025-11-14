<template>
  <div class="space-y-6">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="text-2xl font-semibold text-secondary">Create category</h1>
    </div>
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <form class="grid gap-4 md:grid-cols-2">
        <input placeholder="Name" class="rounded-2xl border border-gray-200 px-4 py-3" />
        <input placeholder="Slug" class="rounded-2xl border border-gray-200 px-4 py-3" />
        <textarea placeholder="Description" class="md:col-span-2 rounded-2xl border border-gray-200 px-4 py-3"></textarea>
        <ImageUploader class="md:col-span-2" />
        <button type="button" class="btn-primary md:col-span-2">Save</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import ImageUploader from '@/components/ImageUploader.vue'
</script>

