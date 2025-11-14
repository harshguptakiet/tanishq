<template>
  <div class="divide-y divide-gray-100 rounded-2xl border border-gray-100 bg-white">
    <div v-for="(item, index) in items" :key="item.title">
      <button class="flex w-full items-center justify-between px-5 py-4 text-left" @click="toggle(index)">
        <span class="font-semibold text-secondary">{{ item.title }}</span>
        <span class="text-primary-500">{{ activeIndex === index ? '−' : '+' }}</span>
      </button>
      <div v-if="activeIndex === index" class="px-5 pb-4 text-sm text-muted">
        <slot name="content" :item="item">
          {{ item.content }}
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})

const activeIndex = ref(0)

const toggle = (index) => {
  activeIndex.value = activeIndex.value === index ? -1 : index
}
</script>

