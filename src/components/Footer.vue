<template>
  <footer class="mt-16 bg-secondary text-white">
    <div class="container mx-auto grid gap-10 px-4 py-12 md:grid-cols-4">
      <div>
        <h3 class="font-display text-2xl">JWELLERY</h3>
        <p class="mt-3 text-sm text-gray-200">
          Bespoke craftsmanship powered by transparent pricing, insured shipping, and lifetime maintenance.
        </p>
        <div class="mt-4 flex gap-3">
          <button class="rounded-full border border-white/30 p-2 hover:bg-white/10">IG</button>
          <button class="rounded-full border border-white/30 p-2 hover:bg-white/10">YT</button>
          <button class="rounded-full border border-white/30 p-2 hover:bg-white/10">FB</button>
        </div>
      </div>
      <div>
        <h4 class="font-semibold uppercase tracking-wide">Explore</h4>
        <ul class="mt-4 space-y-2 text-sm text-gray-200">
          <li><RouterLink to="/categories">Categories</RouterLink></li>
          <li><RouterLink to="/blogs">Journal</RouterLink></li>
          <li><RouterLink to="/wishlist">Wishlist</RouterLink></li>
          <li><RouterLink to="/account/orders">Track Order</RouterLink></li>
        </ul>
      </div>
      <div>
        <h4 class="font-semibold uppercase tracking-wide">Customer Care</h4>
        <ul class="mt-4 space-y-2 text-sm text-gray-200">
          <li>support@jwellery.app</li>
          <li>+91 99887 66554</li>
          <li>Mon - Sun / 9am - 9pm IST</li>
          <li>14-day easy exchange</li>
        </ul>
      </div>
      <div>
        <h4 class="font-semibold uppercase tracking-wide">Newsletter</h4>
        <p class="mt-3 text-sm text-gray-200">Be the first to know about new collections & private previews.</p>
        <form class="mt-4 flex gap-2">
          <input type="email" placeholder="Email address" class="flex-1 rounded-full px-4 py-2 text-gray-900" />
          <button type="submit" class="btn-primary whitespace-nowrap">Notify me</button>
        </form>
      </div>
    </div>
    <div class="border-t border-white/10 py-4 text-center text-xs text-gray-300">
      © {{ new Date().getFullYear() }} JWELLERY. All rights reserved • BIS Certified • Secure Payments
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

