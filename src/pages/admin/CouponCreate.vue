<template>
  <div class="space-y-6">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="text-2xl font-semibold text-secondary">Create coupon</h1>
    </div>
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <form class="grid gap-4 md:grid-cols-2">
        <input placeholder="Code" class="rounded-2xl border border-gray-200 px-4 py-3" />
        <select class="rounded-2xl border border-gray-200 px-4 py-3">
          <option>Percentage</option>
          <option>Flat</option>
        </select>
        <input placeholder="Value" class="rounded-2xl border border-gray-200 px-4 py-3" />
        <input placeholder="Min cart value" class="rounded-2xl border border-gray-200 px-4 py-3" />
        <label class="md:col-span-2 flex items-center gap-2 text-sm text-muted">
          <input type="checkbox" />
          Limit to first purchase
        </label>
        <button type="button" class="btn-primary md:col-span-2">Save coupon</button>
      </form>
    </div>
  </div>
</template>

