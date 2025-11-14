<template>
  <div class="space-y-6">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="text-2xl font-semibold text-secondary">Activity log</h1>
      <p class="text-sm text-muted">Audit actions across users & modules.</p>
    </div>
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card space-y-4">
      <div
        v-for="entry in log"
        :key="entry.id"
        class="rounded-2xl border border-gray-100 p-4"
      >
        <div class="flex items-center justify-between text-sm">
          <div>
            <p class="font-semibold text-secondary">{{ entry.user }}</p>
            <p class="text-xs text-muted">{{ entry.role }}</p>
          </div>
          <span class="text-xs text-muted">{{ entry.time }}</span>
        </div>
        <p class="mt-2 text-sm text-secondary">{{ entry.action }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
const log = [
  { id: 1, user: 'Aarti Singh', role: 'Admin', time: '10:12 AM', action: 'Updated metal rates' },
  { id: 2, user: 'Meera', role: 'Content', time: '09:30 AM', action: 'Published blog post Jaipur heritage' },
]
</script>

