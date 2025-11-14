<template>
  <Modal :open="open" :maxWidth="'max-w-[95vw] sm:max-w-4xl'" @close="$emit('close')">
    <div class="grid gap-4 sm:gap-6 sm:grid-cols-2">
      <!-- Left panel (simple welcome, no coins/benefits) -->
      <div class="hidden rounded-2xl bg-gradient-to-b from-amber-50 to-rose-50 p-6 sm:block">
        <div class="mx-auto mb-6 aspect-square max-w-[240px] overflow-hidden rounded-full bg-white shadow-inner">
          <img src="/pexels-the-glorious-studio-3584518-12026051.jpg" alt="Gift" class="h-full w-full object-cover" />
        </div>
        <div class="text-center">
          <div class="text-lg font-semibold text-secondary">On your first order get</div>
          <div class="mt-2 text-4xl font-extrabold text-brand-700">₹500 off</div>
        </div>
      </div>

      <!-- Right panel: login form -->
      <div class="flex flex-col p-4 sm:p-6">
        <h3 class="text-center text-xl font-bold text-secondary sm:text-left sm:text-2xl">Welcome to Tanishq!</h3>
        <div class="mx-auto mt-2 h-1 w-16 rounded-full bg-brand-700/80 sm:mx-0"></div>
        <p class="mt-2 text-center text-sm leading-snug text-muted sm:text-left">Login/Signup to get exclusive privileges</p>

        <!-- Mobile input group -->
        <form class="mt-5 space-y-4 sm:mt-6" @submit.prevent="requestOtp">
          <!-- Mobile stacked form -->
          <div class="sm:hidden">
            <label class="mb-1 block text-xs font-medium text-muted">Mobile number</label>
            <div class="flex h-12 items-center overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div class="flex h-full shrink-0 items-center gap-2 border-r border-gray-200 bg-gray-50 px-3 text-secondary">
                <span class="text-lg" aria-hidden="true">🇮🇳</span>
                <span class="text-sm font-medium text-secondary">+91</span>
              </div>
              <input
                v-model="mobile"
                type="tel"
                inputmode="numeric"
                pattern="[0-9]*"
                maxlength="10"
                placeholder="Enter mobile number"
                class="min-w-0 flex-1 px-4 text-base outline-none placeholder:text-gray-400"
                required
              />
            </div>
            <p class="mt-1 px-1 text-[11px] text-muted">We’ll send an OTP to this number.</p>
            <button
              type="submit"
              class="mt-3 w-full rounded-full bg-brand-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-800 active:scale-[.99]"
              :disabled="loading || mobile.length < 10"
            >
              <span class="inline-flex items-center justify-center gap-2">
                <span>{{ loading ? 'Sending…' : 'Request OTP' }}</span>
                <span class="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
              </span>
            </button>
          </div>

          <!-- Tablet/Desktop inline form -->
          <div class="hidden items-stretch overflow-hidden rounded-full border border-gray-300 bg-white shadow-sm sm:flex">
            <div class="flex items-center gap-2 border-r border-gray-200 bg-gray-50 px-3 text-secondary">
              <span class="text-xl" aria-hidden="true">🇮🇳</span>
              <span class="text-sm font-medium text-secondary">+91</span>
            </div>
            <input
              v-model="mobile"
              type="tel"
              inputmode="numeric"
              pattern="[0-9]*"
              maxlength="10"
              placeholder="Enter mobile number"
              class="min-w-0 flex-1 px-4 py-3 outline-none"
              required
            />
            <button
              type="submit"
              class="rounded-l-none bg-brand-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
              :disabled="loading || mobile.length < 10"
            >
              <span class="inline-flex items-center justify-center gap-2">
                <span>{{ loading ? 'Sending…' : 'Request OTP' }}</span>
                <span class="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
              </span>
            </button>
          </div>

          <p class="px-1 text-center text-[11px] leading-snug text-muted sm:px-3 sm:text-left sm:text-xs">
            By continuing, I agree to
            <a href="#" class="underline">Terms of Use</a>
            &
            <a href="#" class="underline">Privacy Policy</a>.
          </p>

          <p v-if="error" class="px-1 text-center text-xs font-medium text-red-600 sm:px-3 sm:text-left">{{ error }}</p>
        </form>
      </div>
    </div>
  </Modal>
</template>

<script setup>
import { ref } from 'vue'
import Modal from './Modal.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])

const mobile = ref('')
const loading = ref(false)
const error = ref('')

async function requestOtp() {
  error.value = ''
  if (mobile.value.length < 10) {
    error.value = 'Please enter a valid 10-digit mobile number.'
    return
  }
  try {
    loading.value = true
    // Placeholder: integrate with auth service here
    await new Promise((r) => setTimeout(r, 800))
    // Close modal after mock request
    emit('close')
  } finally {
    loading.value = false
  }
}
</script>
