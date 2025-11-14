<template>
  <div class="mt-8 flex items-center justify-between rounded-2xl border border-gray-100 bg-white px-4 py-3 text-sm shadow-sm">
    <button :disabled="page === 1" class="btn-ghost disabled:opacity-40" @click="$emit('update:page', page - 1)">
      Previous
    </button>
    <div class="flex items-center gap-2">
      <button
        v-for="number in pages"
        :key="number"
        class="h-9 w-9 rounded-full text-center text-sm font-semibold transition"
        :class="number === page ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600'"
        @click="$emit('update:page', number)"
      >
        {{ number }}
      </button>
    </div>
    <button :disabled="page === totalPages" class="btn-ghost disabled:opacity-40" @click="$emit('update:page', page + 1)">
      Next
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: {
    type: Number,
    default: 1,
  },
  totalPages: {
    type: Number,
    default: 1,
  },
})

const pages = computed(() => {
  const start = Math.max(1, props.page - 2)
  const end = Math.min(props.totalPages, start + 4)
  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
})
</script>

