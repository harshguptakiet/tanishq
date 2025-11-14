<template>
  <div class="space-y-6">
    <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h1 class="text-2xl font-semibold text-secondary">Metal rates</h1>
      <p class="text-sm text-muted">Update live gold and silver prices across catalogue.</p>
    </div>
    <div class="grid gap-6 lg:grid-cols-2">
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
        <h3 class="text-lg font-semibold text-secondary">Current rates</h3>
        <ul class="mt-4 space-y-3">
          <li v-for="rate in metalRateStore.rates" :key="rate.metal" class="flex items-center justify-between rounded-2xl border border-gray-100 p-4">
            <div>
              <p class="text-sm uppercase tracking-wide text-muted">{{ rate.metal }}</p>
              <p class="text-xs text-muted">{{ rate.purity }}</p>
            </div>
            <p class="text-xl font-semibold text-secondary">{{ rate.price }}</p>
          </li>
        </ul>
      </div>
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
        <h3 class="text-lg font-semibold text-secondary">Update rate</h3>
        <form class="mt-4 space-y-4" @submit.prevent="handleUpdate">
          <select v-model="form.metal" class="w-full rounded-2xl border border-gray-200 px-4 py-3">
            <option value="Gold">Gold</option>
            <option value="Silver">Silver</option>
          </select>
          <input v-model="form.purity" placeholder="Purity (e.g., 24K)" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
          <input v-model="form.price" type="number" placeholder="Price per gram" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
          <div class="flex gap-3">
            <button class="btn-ghost flex-1" type="button" @click="previewImpact">Preview impact</button>
            <button class="btn-primary flex-1" type="submit">Update</button>
          </div>
        </form>
      </div>
    </div>
    <Modal :open="Boolean(previewList.length)" @close="previewList = []">
      <h3 class="text-xl font-semibold text-secondary">Preview price changes</h3>
      <ul class="mt-4 space-y-2 text-sm">
        <li v-for="item in previewList" :key="item.sku" class="flex items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 px-4 py-2">
          <span>{{ item.sku }}</span>
          <span>{{ item.oldPrice }} → {{ item.newPrice }}</span>
        </li>
      </ul>
    </Modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Modal from '@/components/Modal.vue'
import { useMetalRateStore } from '@/stores/useMetalRateStore'

const metalRateStore = useMetalRateStore()
const form = ref({
  metal: 'Gold',
  purity: '24K',
  price: 6150,
})
const previewList = ref([])

const handleUpdate = async () => {
  await metalRateStore.updateRate(form.value)
}

const previewImpact = async () => {
  previewList.value = await metalRateStore.previewImpact(form.value)
}

onMounted(() => {
  metalRateStore.fetchRates()
})
</script>

