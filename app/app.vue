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
const SITE_URL = 'https://www.greenshop.com'

const route = useRoute()
const { isOpen: authOpen } = useAuthModal()
const { isOpen: orderOpen } = useOrderModal()

const anyModalOpen = computed(() => authOpen.value || orderOpen.value)

// Prevent background scroll while any modal is open (client-only side effect)
watch(anyModalOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

// Global SEO defaults — individual pages override these
useSeoMeta({
  ogSiteName: 'GreenShop',
  ogImage: `${SITE_URL}/images/watering_garden.svg`,
  twitterCard: 'summary_large_image'
})

// Per-route canonical link
useHead(
  computed(() => ({
    link: [{ rel: 'canonical', href: `${SITE_URL}${route.path}` }]
  }))
)
</script>
