<template>
  <Teleport to="body">
    <transition name="fade">
      <div v-if="open" class="fixed inset-0 z-[1000] overflow-y-auto bg-black/40 backdrop-blur">
        <div class="flex min-h-full items-start justify-center p-4 sm:items-center sm:p-6">
          <div :class="['relative w-full rounded-3xl bg-white p-4 sm:p-6 shadow-2xl max-h-[90vh] overflow-auto overflow-x-hidden', maxWidth]" role="dialog" aria-modal="true">
            <button class="absolute right-4 top-4 text-gray-500 hover:text-gray-900" @click="$emit('close')" aria-label="Close">
              ✕
            </button>
            <slot />
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  maxWidth: {
    type: String,
    default: 'max-w-2xl',
  },
})
</script>

