<template>
  <div class="min-h-screen flex flex-col bg-[#FBFBFB]">
    <NuxtRouteAnnouncer />
    <LandingHeader />
    <main class="flex-1">
      <NuxtPage />
    </main>
    <LandingFooter />
    <AuthModal />
    <OrderModal />
  </div>
</template>

<script setup lang="ts">
const { isOpen: authOpen } = useAuthModal()
const { isOpen: orderOpen } = useOrderModal()

const anyModalOpen = computed(() => authOpen.value || orderOpen.value)

watch(anyModalOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})
</script>
