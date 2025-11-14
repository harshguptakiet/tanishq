<template>
  <Modal :open="open" :maxWidth="'max-w-4xl'" @close="$emit('close')">
    <div class="grid gap-6 sm:grid-cols-2">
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
      <div class="flex flex-col p-2 sm:p-6">
        <h3 class="text-2xl font-bold text-secondary">Welcome to Tanishq!</h3>
        <p class="mt-1 text-sm text-muted">Login/Signup to get exclusive privileges</p>

        <!-- Mobile input group -->
        <form class="mt-6 space-y-4" @submit.prevent="requestOtp">
          <div class="flex items-stretch overflow-hidden rounded-full border border-gray-300 bg-white shadow-sm">
            <!-- Country select (minimal with India flag) -->
            <button type="button" class="flex items-center gap-2 px-3 py-2 text-secondary" aria-label="Country code India +91">
              <span class="text-xl" aria-hidden="true">🇮🇳</span>
              <span class="text-sm font-medium text-secondary">+91</span>
              <span class="material-symbols-outlined text-base text-muted" aria-hidden="true">expand_more</span>
            </button>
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
              {{ loading ? 'Sending…' : 'Request OTP' }}
            </button>
          </div>

          <p class="px-3 text-xs text-muted">
            By continuing, I agree to
            <a href="#" class="underline">Terms of Use</a>
            &
            <a href="#" class="underline">Privacy Policy</a>.
          </p>

          <p v-if="error" class="px-3 text-xs font-medium text-red-600">{{ error }}</p>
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
