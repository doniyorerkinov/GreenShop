<template>
  <header class="border-b border-[#EAEAEA] bg-white">
    <div class="mx-auto flex h-[74px] w-full max-w-[1200px] items-center justify-between px-4">
      <!-- Logo -->
      <NuxtLink to="/" class="flex shrink-0 items-center" aria-label="GreenShop Home">
        <img src="/images/logo.svg" alt="GreenShop" class="h-[34px] w-auto" width="150" height="35" />
      </NuxtLink>

      <!-- Desktop nav -->
      <nav class="hidden items-center gap-12 md:flex" aria-label="Main navigation">
        <NuxtLink
          v-for="item in navLinks"
          :key="item.to"
          :to="item.to"
          class="relative py-[26px] text-[15px] font-normal text-[#3D3D3D] transition-colors hover:text-[#46A358]"
          :class="{ 'font-bold text-[#3D3D3D] after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:bg-[#46A358]': isActive(item.to) }"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <!-- Actions -->
      <div class="flex items-center gap-3 sm:gap-5">
        <button
          type="button"
          class="rounded-md p-1 text-[#3D3D3D] transition-colors hover:text-[#46A358]"
          aria-label="Search"
        >
          <img src="/images/search.svg" alt="" class="h-5 w-5" width="20" height="20" />
        </button>

        <NuxtLink
          to="/cart"
          class="relative rounded-md p-1 text-[#3D3D3D] transition-colors hover:text-[#46A358]"
          aria-label="Cart"
        >
          <img src="/images/cart.svg" alt="" class="h-5 w-5" width="24" height="24" />
          <span
            v-if="cartCount > 0"
            class="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#46A358] px-1 text-[10px] font-bold leading-none text-white"
          >
            {{ cartCount }}
          </span>
        </NuxtLink>

        <!-- Login: text hidden on very small screens -->
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-md bg-[#46A358] px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-[#3e944f] sm:px-[18px]"
          @click="openAuth('login')"
        >
          <img src="/images/login.svg" alt="" class="h-4 w-4" width="16" height="16" />
          <span class="hidden sm:inline">Login</span>
        </button>

        <!-- Hamburger (mobile only) -->
        <button
          type="button"
          class="flex items-center justify-center rounded-md p-1 text-[#3D3D3D] transition-colors hover:text-[#46A358] md:hidden"
          :aria-label="mobileMenuOpen ? 'Close menu' : 'Open menu'"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <!-- Hamburger icon -->
          <svg v-if="!mobileMenuOpen" viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <!-- Close icon -->
          <svg v-else viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile nav dropdown -->
    <Transition name="mobile-menu">
      <div v-if="mobileMenuOpen" class="border-t border-[#EAEAEA] bg-white md:hidden">
        <nav class="mx-auto flex max-w-[1200px] flex-col px-4 py-3" aria-label="Mobile navigation">
          <NuxtLink
            v-for="item in navLinks"
            :key="item.to"
            :to="item.to"
            class="border-b border-[#F5F5F5] py-3 text-[15px] font-medium text-[#3D3D3D] transition-colors last:border-0 hover:text-[#46A358]"
            :class="{ 'text-[#46A358]': isActive(item.to) }"
            @click="mobileMenuOpen = false"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
const { cartCount } = useCart()
const { open: openAuth } = useAuthModal()

const mobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' }
]

const isActive = (to: string) => {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(to + '/')
}

// Close mobile menu on route change
watch(() => route.path, () => {
  mobileMenuOpen.value = false
})
</script>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: max-height 0.2s ease, opacity 0.2s ease;
  overflow: hidden;
  max-height: 200px;
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>
