<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div>
        <h1 class="text-2xl font-semibold text-secondary">Products</h1>
        <p class="text-sm text-muted">Manage catalogue, pricing, and inventory.</p>
      </div>
      <div class="flex gap-3">
        <RouterLink to="/admin/products/bulk-upload" class="btn-ghost">Bulk upload</RouterLink>
        <RouterLink to="/admin/products/create" class="btn-primary">Add product</RouterLink>
      </div>
    </div>
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <div class="flex flex-wrap gap-3">
        <input v-model="search" placeholder="Search SKU or name" class="rounded-full border border-gray-200 px-4 py-2 text-sm" />
        <select v-model="status" class="rounded-full border border-gray-200 px-4 py-2 text-sm">
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="draft">Draft</option>
        </select>
      </div>
      <DataTable :columns="columns" :rows="products">
        <template #cell-name="{ row }">
          <div>
            <p class="font-semibold text-secondary">{{ row.name }}</p>
            <p class="text-xs text-muted">SKU {{ row.sku }}</p>
          </div>
        </template>
        <template #actions="{ row }">
          <div class="flex gap-3 text-sm">
            <RouterLink :to="`/admin/products/${row.id}/edit`" class="text-primary-600">Edit</RouterLink>
            <button class="text-red-500" @click="confirmDelete(row)">Delete</button>
          </div>
        </template>
      </DataTable>
    </div>
    <Modal :open="Boolean(selectedProduct)" @close="selectedProduct = null">
      <div class="space-y-4 text-center">
        <h3 class="text-xl font-semibold text-secondary">Delete product?</h3>
        <p class="text-sm text-muted">
          {{ selectedProduct?.name }} will be moved to archive. This action is reversible.
        </p>
        <div class="flex gap-3">
          <button class="btn-ghost flex-1" @click="selectedProduct = null">Cancel</button>
          <button class="btn-secondary flex-1">Confirm</button>
        </div>
      </div>
    </Modal>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import DataTable from '@/components/DataTable.vue'
import Modal from '@/components/Modal.vue'
import { useProductStore } from '@/stores/useProductStore'

const productStore = useProductStore()
const search = ref('')
const status = ref('')
const selectedProduct = ref(null)

const columns = [
  { key: 'name', label: 'Product' },
  { key: 'category', label: 'Category' },
  { key: 'price', label: 'Price' },
  { key: 'inventory', label: 'Inventory' },
]

const products = computed(() =>
  productStore.items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.value.toLowerCase())
    const matchesStatus = status.value ? item.status === status.value : true
    return matchesSearch && matchesStatus
  }),
)

const confirmDelete = (product) => {
  selectedProduct.value = product
}

onMounted(() => {
  productStore.fetchProducts()
})
</script>

