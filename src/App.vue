<script setup>
import { RouterView } from 'vue-router'
import Toast from '@/components/Toast.vue'
</script>

<template>
  <div class="bg-gray-50 text-gray-900">
    <RouterView />
    <Toast />
  </div>
</template>
