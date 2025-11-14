<template>
  <div>
    <div class="flex flex-wrap gap-2 rounded-2xl bg-gray-100 p-1">
      <button
        v-for="(tab, index) in tabs"
        :key="tab"
        class="flex-1 rounded-2xl px-4 py-2 text-sm font-semibold transition"
        :class="index === modelValue ? 'bg-white shadow text-primary-600' : 'text-muted'"
        @click="$emit('update:modelValue', index)"
      >
        {{ tab }}
      </button>
    </div>
    <div class="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <slot :active-index="modelValue" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  tabs: {
    type: Array,
    default: () => [],
  },
  modelValue: {
    type: Number,
    default: 0,
  },
})

defineEmits(['update:modelValue'])
</script>

