<template>
  <label
    class="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/60 p-6 text-center text-sm text-muted"
  >
    <input type="file" class="hidden" :accept="accept" :multiple="multiple" @change="handleFile" />
    <p class="font-semibold text-secondary">Drag & drop or click to upload</p>
    <p class="text-xs">{{ helperText }}</p>
    <p class="mt-2 text-xs text-gray-400">
      {{ fileNames.join(', ') }}
    </p>
  </label>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  accept: {
    type: String,
    default: '*/*',
  },
  multiple: {
    type: Boolean,
    default: false,
  },
  helperText: {
    type: String,
    default: 'Max 25MB each',
  },
})

const emits = defineEmits(['change'])
const fileNames = ref([])

const handleFile = (event) => {
  const files = Array.from(event.target.files || [])
  fileNames.value = files.map((file) => file.name)
  emits('change', files)
}
</script>

