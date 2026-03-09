<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 px-4"
        @click.self="close"
      >
        <div
          role="dialog"
          aria-modal="true"
          :aria-label="activeTab === 'login' ? 'Login' : 'Register'"
          class="relative w-full max-w-[480px] rounded-xl bg-white px-10 py-10 shadow-2xl"
        >
          <!-- Close button -->
          <button
            type="button"
            class="absolute right-5 top-5 text-[#727272] transition-colors hover:text-[#3D3D3D]"
            aria-label="Close"
            @click="close"
          >
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Tabs -->
          <div class="mb-7 flex items-center justify-center gap-3 text-[22px] font-bold">
            <button
              type="button"
              :class="activeTab === 'login' ? 'text-[#46A358]' : 'text-[#3D3D3D]'"
              @click="activeTab = 'login'"
            >
              Login
            </button>
            <span class="text-[#EAEAEA]">|</span>
            <button
              type="button"
              :class="activeTab === 'register' ? 'text-[#46A358]' : 'text-[#3D3D3D]'"
              @click="activeTab = 'register'"
            >
              Register
            </button>
          </div>

          <!-- ── LOGIN FORM ─────────────────────────── -->
          <template v-if="activeTab === 'login'">
            <p class="mb-5 text-[13px] text-[#3D3D3D]">Enter your username and password to login.</p>

            <form @submit.prevent="handleLogin">
              <label for="login-email" class="mb-1 block text-[12px] text-[#727272]">Email address</label>
              <input
                id="login-email"
                v-model="loginForm.email"
                type="email"
                placeholder="almamun_uxui@outlook.com"
                required
                autocomplete="email"
                class="mb-3 h-11 w-full rounded border border-[#EAEAEA] px-4 text-[13px] placeholder-[#C4C4C4] outline-none transition-colors focus:border-[#46A358]"
              />

              <label for="login-password" class="mb-1 block text-[12px] text-[#727272]">Password</label>
              <div class="relative mb-1">
                <input
                  id="login-password"
                  v-model="loginForm.password"
                  :type="showLoginPassword ? 'text' : 'password'"
                  placeholder="············"
                  required
                  autocomplete="current-password"
                  class="h-11 w-full rounded border border-[#EAEAEA] px-4 pr-11 text-[13px] placeholder-[#C4C4C4] outline-none transition-colors focus:border-[#46A358]"
                />
                <button
                  type="button"
                  :aria-label="showLoginPassword ? 'Hide password' : 'Show password'"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-[#A5A5A5] hover:text-[#46A358]"
                  @click="showLoginPassword = !showLoginPassword"
                >
                  <!-- eye-off icon -->
                  <svg v-if="!showLoginPassword" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                  <!-- eye icon -->
                  <svg v-else viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              </div>

              <div class="mb-5 flex justify-end">
                <button type="button" class="text-[13px] text-[#46A358] hover:underline">
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                class="mb-6 h-12 w-full rounded-md bg-[#46A358] text-[15px] font-bold text-white hover:bg-[#3d8f4d]"
              >
                Login
              </button>
            </form>

            <div class="relative mb-5 flex items-center">
              <span class="h-px flex-1 bg-[#EAEAEA]" />
              <span class="mx-4 text-[13px] text-[#727272]">Or login with</span>
              <span class="h-px flex-1 bg-[#EAEAEA]" />
            </div>

            <div class="space-y-3">
              <button
                type="button"
                class="flex h-11 w-full items-center justify-center gap-3 rounded border border-[#EAEAEA] text-[13px] font-medium text-[#3D3D3D] transition-colors hover:bg-[#FBFBFB]"
              >
                <img src="/images/social/google.png" alt="Google" class="h-5 w-5 object-contain" />
                Login with Google
              </button>
              <button
                type="button"
                class="flex h-11 w-full items-center justify-center gap-3 rounded border border-[#EAEAEA] text-[13px] font-medium text-[#3D3D3D] transition-colors hover:bg-[#FBFBFB]"
              >
                <img src="/images/social/facebook.png" alt="Facebook" class="h-5 w-5 object-contain" />
                Login with Facebook
              </button>
            </div>
          </template>

          <!-- ── REGISTER FORM ──────────────────────── -->
          <template v-else>
            <p class="mb-5 text-[13px] text-[#3D3D3D]">Enter your email and password to register.</p>

            <form @submit.prevent="handleRegister">
              <label for="reg-username" class="mb-1 block text-[12px] text-[#727272]">Username</label>
              <input
                id="reg-username"
                v-model="registerForm.username"
                type="text"
                placeholder="Username"
                required
                autocomplete="username"
                class="mb-3 h-11 w-full rounded border border-[#EAEAEA] px-4 text-[13px] placeholder-[#C4C4C4] outline-none transition-colors focus:border-[#46A358]"
              />

              <label for="reg-email" class="mb-1 block text-[12px] text-[#727272]">Email address</label>
              <input
                id="reg-email"
                v-model="registerForm.email"
                type="email"
                placeholder="Enter your email address"
                required
                autocomplete="email"
                class="mb-3 h-11 w-full rounded border border-[#EAEAEA] px-4 text-[13px] placeholder-[#C4C4C4] outline-none transition-colors focus:border-[#46A358]"
              />

              <label for="reg-password" class="mb-1 block text-[12px] text-[#727272]">Password</label>
              <div class="relative mb-3">
                <input
                  id="reg-password"
                  v-model="registerForm.password"
                  :type="showRegisterPassword ? 'text' : 'password'"
                  placeholder="Password"
                  required
                  autocomplete="new-password"
                  class="h-11 w-full rounded border border-[#EAEAEA] px-4 pr-11 text-[13px] placeholder-[#C4C4C4] outline-none transition-colors focus:border-[#46A358]"
                />
                <button
                  type="button"
                  :aria-label="showRegisterPassword ? 'Hide password' : 'Show password'"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-[#A5A5A5] hover:text-[#46A358]"
                  @click="showRegisterPassword = !showRegisterPassword"
                >
                  <svg v-if="!showRegisterPassword" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                  <svg v-else viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              </div>

              <label for="reg-confirm" class="mb-1 block text-[12px] text-[#727272]">Confirm Password</label>
              <input
                id="reg-confirm"
                v-model="registerForm.confirmPassword"
                type="password"
                placeholder="Confirm Password"
                required
                autocomplete="new-password"
                class="mb-5 h-11 w-full rounded border border-[#EAEAEA] px-4 text-[13px] placeholder-[#C4C4C4] outline-none transition-colors focus:border-[#46A358]"
              />

              <p v-if="registerError" class="mb-3 text-[12px] text-red-500">{{ registerError }}</p>

              <button
                type="submit"
                class="mb-6 h-12 w-full rounded-md bg-[#46A358] text-[15px] font-bold text-white hover:bg-[#3d8f4d]"
              >
                Register
              </button>
            </form>

            <div class="relative mb-5 flex items-center">
              <span class="h-px flex-1 bg-[#EAEAEA]" />
              <span class="mx-4 text-[13px] text-[#727272]">Or register with</span>
              <span class="h-px flex-1 bg-[#EAEAEA]" />
            </div>

            <div class="space-y-3">
              <button
                type="button"
                class="flex h-11 w-full items-center justify-center gap-3 rounded border border-[#EAEAEA] text-[13px] font-medium text-[#3D3D3D] transition-colors hover:bg-[#FBFBFB]"
              >
                <img src="/images/social/google.png" alt="Google" class="h-5 w-5 object-contain" />
                Continue with Google
              </button>
              <button
                type="button"
                class="flex h-11 w-full items-center justify-center gap-3 rounded border border-[#EAEAEA] text-[13px] font-medium text-[#3D3D3D] transition-colors hover:bg-[#FBFBFB]"
              >
                <img src="/images/social/facebook.png" alt="Facebook" class="h-5 w-5 object-contain" />
                Continue with Facebook
              </button>
            </div>
          </template>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const { isOpen, activeTab, close } = useAuthModal()

/* ── Login ───────────────────────────────────────── */
const loginForm = reactive({ email: '', password: '' })
const showLoginPassword = ref(false)

const handleLogin = () => {
  close()
}

/* ── Register ────────────────────────────────────── */
const registerForm = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})
const showRegisterPassword = ref(false)
const registerError = ref('')

const handleRegister = () => {
  if (registerForm.password !== registerForm.confirmPassword) {
    registerError.value = 'Passwords do not match.'
    return
  }
  registerError.value = ''
  close()
}

/* Close on Escape ───────────────────────────────── */
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') close()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

/* Reset forms when modal closes ─────────────────── */
watch(isOpen, open => {
  if (!open) {
    Object.assign(loginForm, { email: '', password: '' })
    Object.assign(registerForm, { username: '', email: '', password: '', confirmPassword: '' })
    showLoginPassword.value = false
    showRegisterPassword.value = false
    registerError.value = ''
  }
})
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-active > div,
.modal-leave-active > div {
  transition: transform 0.2s ease;
}
.modal-enter-from > div,
.modal-leave-to > div {
  transform: scale(0.95) translateY(-8px);
}
</style>
