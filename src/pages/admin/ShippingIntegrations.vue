<template>
  <div class="space-y-6">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="text-2xl font-semibold text-secondary">Shipping integrations</h1>
      <p class="text-sm text-muted">Manage carrier API keys and test connectivity.</p>
    </div>
    <div class="grid gap-6 lg:grid-cols-2">
      <article
        v-for="provider in providers"
        :key="provider.name"
        class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card"
      >
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-xl font-semibold text-secondary">{{ provider.name }}</h3>
            <p class="text-sm text-muted">{{ provider.description }}</p>
          </div>
          <span class="badge" :class="provider.active ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-muted'">
            {{ provider.active ? 'Live' : 'Disabled' }}
          </span>
        </div>
        <form class="mt-4 space-y-3">
          <input placeholder="API key" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
          <input placeholder="Secret" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
          <div class="flex gap-3">
            <button class="btn-ghost flex-1" type="button" @click="testConnection(provider.name)">Test</button>
            <button class="btn-primary flex-1" type="button">Save</button>
          </div>
        </form>
      </article>
    </div>
  </div>
</template>

<script setup>
const providers = [
  { name: 'Shiprocket', description: 'Express & economy', active: true },
  { name: 'Delhivery', description: 'Nationwide coverage', active: true },
  { name: 'Blue Dart', description: 'High value insured shipping', active: false },
  { name: 'DTDC', description: 'Pan India network', active: false },
]

const testConnection = (provider) => {
  alert(`Testing ${provider}`)
}
</script>

