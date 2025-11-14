<template>
  <div class="container mx-auto grid gap-8 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_360px]">
    <section class="space-y-6">
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
        <div class="flex items-center justify-between">
          <h1 class="section-title">Secure checkout</h1>
          <p class="text-sm text-muted">Step {{ checkoutStore.activeStep + 1 }} of {{ checkoutStore.steps.length }}</p>
        </div>
        <div class="mt-6 flex gap-2">
          <div
            v-for="(step, index) in checkoutStore.steps"
            :key="step"
            class="flex flex-1 items-center gap-2"
          >
            <div
              class="flex h-10 w-10 items-center justify-center rounded-full border-2"
              :class="index <= checkoutStore.activeStep ? 'border-primary-500 text-primary-600' : 'border-gray-200 text-gray-400'"
            >
              {{ index + 1 }}
            </div>
            <p class="text-sm font-semibold" :class="index <= checkoutStore.activeStep ? 'text-secondary' : 'text-muted'">
              {{ step }}
            </p>
          </div>
        </div>
      </div>
      <div class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
        <component :is="currentStepComponent" />
        <div class="mt-6 flex items-center justify-between">
          <button class="btn-ghost" :disabled="checkoutStore.activeStep === 0" @click="checkoutStore.goToStep(checkoutStore.activeStep - 1)">
            Back
          </button>
          <button class="btn-primary" @click="handleNext">
            {{ checkoutStore.activeStep === checkoutStore.steps.length - 1 ? 'Pay now' : 'Continue' }}
          </button>
        </div>
      </div>
    </section>
    <aside class="rounded-3xl border border-gray-100 bg-white p-6 shadow-card">
      <h3 class="text-lg font-semibold text-secondary">Order summary</h3>
      <div class="mt-4 space-y-3 text-sm">
        <div class="flex justify-between text-muted">
          <span>Items</span>
          <span>{{ cartStore.totalItems }}</span>
        </div>
        <div class="flex justify-between text-muted">
          <span>Subtotal</span>
          <span>{{ cartStore.formattedSubtotal }}</span>
        </div>
        <div class="flex justify-between text-muted">
          <span>Shipping</span>
          <span>Complimentary</span>
        </div>
        <div class="flex justify-between text-muted">
          <span>Taxes</span>
          <span>Included</span>
        </div>
        <hr class="border-dashed border-gray-200" />
        <div class="flex justify-between text-base font-semibold text-secondary">
          <span>Total</span>
          <span>{{ cartStore.formattedSubtotal }}</span>
        </div>
      </div>
    </aside>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useCartStore } from '@/stores/useCartStore'
import { useCheckoutStore } from '@/stores/useCheckoutStore'

const cartStore = useCartStore()
const checkoutStore = useCheckoutStore()

const AddressStep = {
  template: `
    <form class="grid gap-4 md:grid-cols-2">
      <input placeholder="Full name" class="rounded-2xl border border-gray-200 px-4 py-3" />
      <input placeholder="Phone" class="rounded-2xl border border-gray-200 px-4 py-3" />
      <input placeholder="Address line 1" class="rounded-2xl border border-gray-200 px-4 py-3 md:col-span-2" />
      <input placeholder="City" class="rounded-2xl border border-gray-200 px-4 py-3" />
      <input placeholder="State" class="rounded-2xl border border-gray-200 px-4 py-3" />
      <input placeholder="PIN code" class="rounded-2xl border border-gray-200 px-4 py-3" />
    </form>
  `,
}

const ShippingStep = {
  template: `
    <div class="space-y-4">
      <label class="flex items-center justify-between rounded-2xl border border-gray-200 p-4">
        <div>
          <p class="font-semibold text-secondary">Insured express</p>
          <p class="text-sm text-muted">1-3 days via Blue Dart</p>
        </div>
        <span class="text-sm font-semibold text-primary-600">Complimentary</span>
      </label>
      <label class="flex items-center justify-between rounded-2xl border border-gray-200 p-4">
        <div>
          <p class="font-semibold text-secondary">Store pickup</p>
          <p class="text-sm text-muted">Ready in 24 hours</p>
        </div>
        <span class="text-sm font-semibold text-muted">Free</span>
      </label>
    </div>
  `,
}

const PaymentStep = {
  template: `
    <div class="space-y-4">
      <label class="flex items-center gap-3 rounded-2xl border border-gray-200 p-4">
        <input type="radio" name="payment" checked />
        <div>
          <p class="font-semibold text-secondary">UPI</p>
          <p class="text-sm text-muted">GPay, PhonePe, Paytm</p>
        </div>
      </label>
      <label class="flex items-center gap-3 rounded-2xl border border-gray-200 p-4">
        <input type="radio" name="payment" />
        <div>
          <p class="font-semibold text-secondary">Credit / Debit Card</p>
          <p class="text-sm text-muted">Visa, MasterCard, Amex</p>
        </div>
      </label>
      <label class="flex items-center gap-3 rounded-2xl border border-gray-200 p-4">
        <input type="radio" name="payment" />
        <div>
          <p class="font-semibold text-secondary">Netbanking</p>
          <p class="text-sm text-muted">All major banks</p>
        </div>
      </label>
      <label class="flex items-center gap-3 rounded-2xl border border-gray-200 p-4">
        <input type="radio" name="payment" />
        <div>
          <p class="font-semibold text-secondary">Wallets</p>
          <p class="text-sm text-muted">Amazon Pay, Mobikwik</p>
        </div>
      </label>
      <label class="flex items-center gap-3 rounded-2xl border border-gray-200 p-4">
        <input type="radio" name="payment" />
        <div>
          <p class="font-semibold text-secondary">Cash on Delivery</p>
          <p class="text-sm text-muted">Advance of ₹2,000 required</p>
        </div>
      </label>
    </div>
  `,
}

const components = [AddressStep, ShippingStep, PaymentStep]
const currentStepComponent = computed(() => components[checkoutStore.activeStep])

const handleNext = () => {
  if (checkoutStore.activeStep === components.length - 1) {
    checkoutStore.submitPayment()
  } else {
    checkoutStore.goToStep(checkoutStore.activeStep + 1)
  }
}

onMounted(() => {
  checkoutStore.calculateOrder()
})
</script>

