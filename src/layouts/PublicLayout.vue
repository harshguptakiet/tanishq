<template>
  <div class="app-container bg-gray-50">
    <Header @book-appointment="openAppointmentDrawer" />
    <!-- Navbar placed outside sticky header so it scrolls away -->
    <Navbar />
    <main class="flex-1">
      <RouterView v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </RouterView>
    </main>
    <Footer />
    <Drawer :open="Boolean(uiStore.drawer)" @close="uiStore.closeDrawer">
      <component :is="uiStore.drawer?.component" v-bind="uiStore.drawer?.props" />
    </Drawer>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import Header from '@/components/Header.vue'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
import Drawer from '@/components/Drawer.vue'
import { useUiStore } from '@/stores/useUiStore'
import { useCartStore } from '@/stores/useCartStore'

const uiStore = useUiStore()
const cartStore = useCartStore()

onMounted(() => {
  cartStore.fetchCart()
})

const openAppointmentDrawer = () => {
  uiStore.openDrawer({
    component: {
      template: `
        <div class="space-y-4">
          <h3 class="text-xl font-semibold text-secondary">Book a virtual appointment</h3>
          <p class="text-sm text-muted">Our stylists will reach out within 24 hours.</p>
          <form class="space-y-3">
            <input type="text" placeholder="Full name" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
            <input type="email" placeholder="Email" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
            <input type="tel" placeholder="Phone" class="w-full rounded-2xl border border-gray-200 px-4 py-3" />
            <button type="button" class="btn-primary w-full">Schedule</button>
          </form>
        </div>
      `,
    },
  })
}
</script>

