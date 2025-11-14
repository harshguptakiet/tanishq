<template>
  <div class="flex items-center gap-3 text-center">
    <div v-for="unit in timeUnits" :key="unit.label" class="rounded-2xl bg-white/20 px-4 py-2">
      <p class="text-2xl font-bold">{{ unit.value }}</p>
      <p class="text-xs uppercase tracking-wide text-white/70">{{ unit.label }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  expiresAt: {
    type: String,
    required: true,
  },
})

const remaining = ref({})
let timer = null

const calculate = () => {
  const target = new Date(props.expiresAt).getTime()
  const now = Date.now()
  const diff = Math.max(target - now, 0)
  remaining.value = {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

const timeUnits = computed(() => [
  { label: 'Days', value: remaining.value.days?.toString().padStart(2, '0') ?? '00' },
  { label: 'Hours', value: remaining.value.hours?.toString().padStart(2, '0') ?? '00' },
  { label: 'Minutes', value: remaining.value.minutes?.toString().padStart(2, '0') ?? '00' },
  { label: 'Seconds', value: remaining.value.seconds?.toString().padStart(2, '0') ?? '00' },
])

onMounted(() => {
  calculate()
  timer = setInterval(calculate, 1000)
})

onUnmounted(() => clearInterval(timer))
</script>

