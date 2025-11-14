<template>
  <div class="container mx-auto space-y-6 px-4 py-10">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div class="flex flex-wrap items-center gap-4">
        <div class="h-16 w-16 rounded-full bg-gradient-to-br from-primary-200 to-primary-500" />
        <div>
          <p class="text-sm uppercase tracking-wide text-muted">Member since 2019</p>
          <h1 class="text-3xl font-semibold text-secondary">{{ authStore.user?.firstName || 'Guest' }}</h1>
          <p class="text-sm text-muted">{{ authStore.user?.email }}</p>
        </div>
        <button class="btn-ghost ml-auto" @click="authStore.logout">Sign out</button>
      </div>
    </div>
    <div class="grid gap-6 md:grid-cols-2">
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
        <h2 class="text-xl font-semibold text-secondary">Profile details</h2>
        <form class="mt-4 space-y-4">
          <input placeholder="First name" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
          <input placeholder="Last name" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
          <input placeholder="Email" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
          <button type="button" class="btn-primary w-full">Save</button>
        </form>
      </div>
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
        <h2 class="text-xl font-semibold text-secondary">Security</h2>
        <form class="mt-4 space-y-4">
          <input placeholder="Current password" type="password" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
          <input placeholder="New password" type="password" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
          <input placeholder="Confirm password" type="password" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
          <button type="button" class="btn-secondary w-full">Update password</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/useAuthStore'

const authStore = useAuthStore()
</script>

