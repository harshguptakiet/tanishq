<template>
  <div class="space-y-6">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="text-2xl font-semibold text-secondary">Roles & permissions</h1>
      <p class="text-sm text-muted">Fine-grained access control for admins.</p>
    </div>
    <div class="grid gap-6 lg:grid-cols-2">
      <div
        v-for="role in roles"
        :key="role.name"
        class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card"
      >
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-xl font-semibold text-secondary">{{ role.name }}</h3>
            <p class="text-sm text-muted">{{ role.description }}</p>
          </div>
          <button class="btn-ghost">Edit</button>
        </div>
        <ul class="mt-4 space-y-2 text-sm text-muted">
          <li v-for="permission in role.permissions" :key="permission">• {{ permission }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
const roles = [
  { name: 'Super Admin', description: 'Full access', permissions: ['Products', 'Orders', 'Settings'] },
  { name: 'Content', description: 'CMS & blog only', permissions: ['CMS', 'Blogs', 'Banners'] },
]
</script>

