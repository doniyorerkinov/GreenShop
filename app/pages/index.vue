<template>
  <div>
    <LandingBanner />
    <ProductCatalog />
  </div>
</template>

<script setup lang="ts">
import ProductCatalog from '~/components/catalog/ProductCatalog.vue'

useSeoMeta({
  title: 'Home',
  description:
    'GreenShop is your online plant destination. Shop a wide range of houseplants, seeds, succulents and accessories — shipped from our greenhouse straight to your door.',
  ogTitle: "GreenShop – Let's Make a Better Planet",
  ogDescription:
    'Discover beautiful houseplants, seeds and accessories at affordable prices. Fast shipping from GreenShop.',
  ogImage: '/images/watering_garden.svg',
  ogType: 'website'
})
</script>
