<template>
  <div class="pointer-events-none fixed right-4 top-4 z-50 space-y-3">
    <transition-group name="toast" tag="div">
      <div
        v-for="toast in uiStore.toasts"
        :key="toast.id"
        class="pointer-events-auto flex min-w-[280px] items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl"
      >
        <div class="h-10 w-10 rounded-full" :class="typeColors[toast.type] || typeColors.default"></div>
        <div>
            <p class="text-sm font-semibold text-secondary">{{ toast.title }}</p>
            <p class="text-xs text-muted">{{ toast.message }}</p>
        </div>
        <button class="text-xs text-muted" @click="uiStore.dismissToast(toast.id)">✕</button>
      </div>
    </transition-group>
  </div>
</template>

<script setup>
import { useUiStore } from '@/stores/useUiStore'

const uiStore = useUiStore()
const typeColors = {
  success: 'bg-green-100',
  error: 'bg-red-100',
  info: 'bg-blue-100',
  warning: 'bg-yellow-100',
  default: 'bg-gray-200',
}
</script>

