<template>
  <div class="space-y-4">
    <div class="flex flex-wrap gap-4">
      <div
        v-for="(image, index) in previews"
        :key="index"
        class="relative h-28 w-28 overflow-hidden rounded-2xl border border-gray-200"
      >
        <img :src="image" alt="preview" class="h-full w-full object-cover" />
        <button class="absolute right-2 top-2 rounded-full bg-black/70 px-2 text-xs text-white" @click="remove(index)">
          ✕
        </button>
      </div>
      <label
        class="flex h-28 w-28 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 text-xs text-muted"
      >
        +
        <input type="file" class="hidden" accept="image/*" multiple @change="handleFiles" />
      </label>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emits = defineEmits(['update:modelValue'])
const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [],
  },
})

const previews = ref(props.modelValue)

const handleFiles = (event) => {
  const files = Array.from(event.target.files || [])
  files.forEach((file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      previews.value.push(e.target.result)
      emits('update:modelValue', previews.value)
    }
    reader.readAsDataURL(file)
  })
}

const remove = (index) => {
  previews.value.splice(index, 1)
  emits('update:modelValue', previews.value)
}
</script>

