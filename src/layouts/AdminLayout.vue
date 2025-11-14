<template>
  <div class="flex min-h-screen bg-gray-50">
    <AdminSidebar />
    <div class="flex flex-1 flex-col">
      <AdminNavbar />
      <main class="flex-1 p-6">
        <RouterView v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </RouterView>
      </main>
    </div>
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import AdminSidebar from '@/components/AdminSidebar.vue'
import AdminNavbar from '@/components/AdminNavbar.vue'
</script>

