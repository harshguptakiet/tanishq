<template>
  <div class="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
    <p class="text-sm uppercase tracking-wide text-muted">404</p>
    <h1 class="text-4xl font-semibold text-secondary">This page slipped out of our vault.</h1>
    <RouterLink to="/" class="btn-primary">Back to home</RouterLink>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

