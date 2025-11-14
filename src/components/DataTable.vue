<template>
  <div class="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
    <table class="min-w-full divide-y divide-gray-100 text-sm">
      <thead class="bg-gray-50 text-xs uppercase tracking-wider text-muted">
        <tr>
          <th v-for="column in columns" :key="column.key" class="px-6 py-3 text-left font-semibold">
            {{ column.label }}
          </th>
          <th v-if="$slots.actions" class="px-6 py-3" />
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-50">
        <tr v-for="row in rows" :key="row.id" class="hover:bg-gray-50/70">
          <td v-for="column in columns" :key="column.key" class="px-6 py-4 text-secondary">
            <slot :name="`cell-${column.key}`" :row="row">
              {{ row[column.key] }}
            </slot>
          </td>
          <td v-if="$slots.actions" class="px-6 py-4 text-right">
            <slot name="actions" :row="row" />
          </td>
        </tr>
      </tbody>
    </table>
    <div v-if="!rows.length" class="p-6 text-center text-sm text-muted">
      No records yet.
    </div>
  </div>
</template>

<script setup>
defineProps({
  columns: {
    type: Array,
    default: () => [],
  },
  rows: {
    type: Array,
    default: () => [],
  },
})
</script>

