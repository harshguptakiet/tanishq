<template>
  <transition name="slide">
    <div v-if="open" class="fixed inset-0 z-50 flex">
      <div class="flex-1 bg-black/40" @click="$emit('close')" />
      <div class="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl">
        <button class="mb-4 rounded-full border border-gray-200 px-3 py-1 text-sm" @click="$emit('close')">
          Close
        </button>
        <slot />
      </div>
    </div>
  </transition>
</template>

<script setup>
defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})
</script>

