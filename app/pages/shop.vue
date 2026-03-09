<template>
  <div class="pt-3">
    <ProductCatalog />
  </div>
</template>

<script setup lang="ts">
import ProductCatalog from '~/components/catalog/ProductCatalog.vue'

useSeoMeta({
  title: 'Shop – All Plants',
  description:
    'Browse GreenShop\'s full collection of houseplants, succulents, seeds and gardening accessories. Filter by category, price and size. Free shipping on orders over $60.',
  ogTitle: 'Shop All Plants | GreenShop',
  ogDescription:
    'Find the perfect plant for your home. Houseplants, succulents, seeds and accessories — all at great prices.',
  ogImage: '/images/plant_renovation.svg',
  ogType: 'website'
})
</script>
