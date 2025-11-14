<template>
  <div class="space-y-6">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="text-2xl font-semibold text-secondary">Bulk upload</h1>
      <p class="text-sm text-muted">Ingest CSV/Excel, preview errors, and confirm.</p>
    </div>
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <FileUpload accept=".csv,.xlsx" @change="handleFiles" helper-text="CSV or XLSX, max 10MB" />
      <div v-if="rows.length" class="mt-6">
        <h3 class="text-lg font-semibold text-secondary">Preview</h3>
        <DataTable :columns="columns" :rows="rows">
          <template #actions="{ row }">
            <span :class="row.valid ? 'text-green-600' : 'text-red-500'">{{ row.valid ? 'Ready' : 'Fix required' }}</span>
          </template>
        </DataTable>
        <button class="btn-primary mt-4">Submit for processing</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FileUpload from '@/components/FileUpload.vue'
import DataTable from '@/components/DataTable.vue'

const rows = ref([])
const columns = [
  { key: 'sku', label: 'SKU' },
  { key: 'name', label: 'Name' },
  { key: 'price', label: 'Price' },
]

const handleFiles = (files) => {
  rows.value = files.map((file, index) => ({
    id: index,
    sku: `AUTO-${index}`,
    name: file.name,
    price: '₹0.00',
    valid: index % 2 === 0,
  }))
}
</script>

