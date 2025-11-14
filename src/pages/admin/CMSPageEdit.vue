<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <h1 class="text-2xl font-semibold text-secondary">Edit CMS page</h1>
        <p class="text-sm text-muted">{{ page.slug }}</p>
      </div>
      <button class="btn-primary">Save</button>
    </div>
    <div class="grid gap-6 lg:grid-cols-3">
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card lg:col-span-2">
        <div class="flex gap-3">
          <button class="rounded-full border border-gray-200 px-3 py-1 text-sm" @click="applyFormat('bold')">Bold</button>
          <button class="rounded-full border border-gray-200 px-3 py-1 text-sm" @click="applyFormat('italic')">Italic</button>
          <button class="rounded-full border border-gray-200 px-3 py-1 text-sm" @click="applyFormat('insertUnorderedList')">List</button>
        </div>
        <div
          ref="editor"
          contenteditable
          class="mt-4 min-h-[300px] rounded-3xl border border-gray-100 px-4 py-3 leading-relaxed"
          v-html="page.content"
        ></div>
      </div>
      <div class="space-y-4">
        <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
          <h3 class="text-lg font-semibold text-secondary">SEO</h3>
          <input placeholder="Meta title" class="mt-3 w-full rounded-2xl border border-gray-200 px-4 py-3" />
          <textarea placeholder="Meta description" class="mt-3 w-full rounded-2xl border border-gray-200 px-4 py-3"></textarea>
        </div>
        <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
          <label class="flex items-center gap-2 text-sm text-muted">
            <input type="checkbox" checked />
            Publish page
          </label>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const editor = ref(null)
const page = ref({
  slug: '/about',
  content: '<p>Luxury is sustainable when artisans are celebrated.</p>',
})

const applyFormat = (command) => document.execCommand(command)
</script>

