<template>
  <aside class="hidden w-64 flex-shrink-0 flex-col border-r border-gray-100 bg-white p-6 lg:flex">
    <RouterLink to="/admin" class="font-display text-2xl font-semibold tracking-widest text-primary-600">
      JWELLERY Admin
    </RouterLink>
    <nav class="mt-8 space-y-1 text-sm font-semibold text-muted">
      <RouterLink
        v-for="item in menu"
        :key="item.label"
        :to="item.to"
        class="block rounded-2xl px-4 py-2 transition hover:bg-primary-50 hover:text-primary-700"
        active-class="bg-primary-100 text-primary-700"
      >
        {{ item.label }}
      </RouterLink>
    </nav>
  </aside>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const menu = [
  { label: 'Dashboard', to: '/admin' },
  { label: 'Products', to: '/admin/products' },
  { label: 'Categories', to: '/admin/categories' },
  { label: 'Orders', to: '/admin/orders' },
  { label: 'Metal Rates', to: '/admin/metal-rates' },
  { label: 'Shipping', to: '/admin/shipping' },
  { label: 'Banners', to: '/admin/banners' },
  { label: 'CMS Pages', to: '/admin/cms' },
  { label: 'Blogs', to: '/admin/blogs' },
  { label: 'Coupons', to: '/admin/coupons' },
  { label: 'Users & Roles', to: '/admin/users' },
  { label: 'Activity Log', to: '/admin/activity-log' },
]
</script>

