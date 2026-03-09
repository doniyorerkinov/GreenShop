<template>
  <section class="mx-auto w-full max-w-[1200px] px-4 py-10">
    <div v-if="!product" class="py-24 text-center text-[#727272]">
      <p class="text-xl">Product not found.</p>
      <NuxtLink to="/shop" class="mt-4 inline-block text-[#46A358] hover:underline">Back to Shop</NuxtLink>
    </div>
    <div v-if="product" class="grid gap-8 lg:grid-cols-2">
      <div class="grid gap-4 md:grid-cols-[86px_1fr]">
        <!-- Thumbnails: horizontal row on mobile, vertical column on md+ -->
        <div class="order-2 flex flex-wrap justify-center gap-2 md:order-1 md:flex-col md:flex-nowrap md:justify-start">
          <button
            v-for="(image, index) in galleryImages"
            :key="`${image}-${index}`"
            type="button"
            class="h-[64px] w-[64px] overflow-hidden rounded border bg-[#FBFBFB] p-1 md:h-[86px] md:w-[86px]"
            :class="selectedImageIndex === index ? 'border-[#46A358]' : 'border-[#EAEAEA]'"
            @click="selectedImageIndex = index"
          >
            <img :src="image" :alt="`${product.name} thumbnail ${index + 1}`" class="h-full w-full object-contain" />
          </button>
        </div>

        <!-- Main image -->
        <div class="order-1 relative rounded-md bg-[#FBFBFB] p-5 md:order-2 md:p-8">
          <button
            type="button"
            class="absolute right-4 top-4 rounded-full bg-white p-2 text-[#3D3D3D] shadow-sm hover:text-[#46A358]"
            aria-label="Open large image"
            @click="isLightboxOpen = true"
          >
            <img src="/images/search.svg" alt="" class="h-4 w-4" width="16" height="16" />
          </button>
          <img :src="selectedImage" :alt="product.name" class="mx-auto h-auto max-h-[280px] w-full object-contain sm:max-h-[360px] lg:max-h-[420px]" />
        </div>
      </div>

      <div>
        <h1 class="text-2xl font-bold text-[#3D3D3D] sm:text-3xl lg:text-5xl">{{ product.name }}</h1>
        <p class="mt-2 text-2xl font-bold text-[#46A358] sm:text-3xl lg:text-[34px]">${{ product.price.toFixed(2) }}</p>
        <p class="mt-5 text-lg leading-8 text-[#727272]">
          {{ product.shortDescription }}
        </p>

        <div class="mt-6">
          <h2 class="mb-2 text-2xl font-semibold text-[#3D3D3D]">Size:</h2>
          <div class="flex gap-2">
            <span
              v-for="size in product.sizes"
              :key="size"
              class="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-[#46A35880] px-3 text-sm font-medium text-[#46A358]"
            >
              {{ size }}
            </span>
          </div>
        </div>

        <div class="mt-7 flex flex-wrap items-center gap-3 sm:gap-3">
          <div class="flex items-center gap-4 rounded-full border border-[#EAEAEA] px-3 py-1">
            <button
              type="button"
              class="flex h-8 w-8 items-center justify-center rounded-full bg-[#46A358] text-2xl leading-none text-white disabled:opacity-50"
              :disabled="quantity <= 1"
              @click="decreaseQuantity"
            >
              -
            </button>
            <span class="min-w-4 text-lg font-medium text-[#3D3D3D]">{{ quantity }}</span>
            <button
              type="button"
              class="flex h-8 w-8 items-center justify-center rounded-full bg-[#46A358] text-2xl leading-none text-white"
              @click="increaseQuantity"
            >
              +
            </button>
          </div>

          <button type="button" class="rounded-md bg-[#46A358] px-7 py-3 text-sm font-bold text-white">
            BUY NOW
          </button>
          <button
            type="button"
            class="rounded-md border border-[#46A358] px-7 py-3 text-sm font-bold text-[#46A358]"
            @click="handleAddToCart"
          >
            ADD TO CART
          </button>
        </div>

        <div class="mt-7 space-y-1 text-base text-[#727272]">
          <p>SKU: {{ product.sku }}</p>
          <p>Categories: {{ product.category }}</p>
          <p>Tags: {{ product.tags.join(', ') }}</p>
        </div>
      </div>
    </div>

    <div class="mt-12 border-t border-[#EAEAEA] pt-7">
      <h2 class="text-2xl font-bold text-[#46A358]">Product Description</h2>
      <p class="mt-4 text-lg leading-8 text-[#727272]">
        This is a placeholder detail page. Share the final design and I will match it exactly.
      </p>
    </div>

    <div class="mt-14">
      <h2 class="mb-6 text-2xl font-bold text-[#46A358]">Recommended Products</h2>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article v-for="item in recommendedProducts" :key="item.id" class="group">
          <NuxtLink :to="`/product/${item.id}`" class="block rounded-md bg-[#FBFBFB] p-4">
            <div class="mb-4 flex h-[150px] items-center justify-center sm:h-[180px] lg:h-[210px]">
              <img :src="item.image" :alt="item.name" class="h-full w-full object-contain" />
            </div>
            <h3 class="text-lg text-[#3D3D3D]">{{ item.name }}</h3>
            <div class="mt-1 flex items-center gap-2">
              <p class="text-2xl font-bold text-[#46A358]">${{ item.price.toFixed(2) }}</p>
              <p v-if="item.oldPrice" class="text-sm text-[#A5A5A5] line-through">
                ${{ item.oldPrice.toFixed(2) }}
              </p>
            </div>
          </NuxtLink>
        </article>
      </div>
    </div>

    <div
      v-if="isLightboxOpen && product"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-6"
      @click.self="isLightboxOpen = false"
    >
      <button
        type="button"
        class="absolute right-6 top-6 text-4xl leading-none text-white"
        aria-label="Close"
        @click="isLightboxOpen = false"
      >
        ×
      </button>
      <button
        type="button"
        class="absolute left-5 rounded-full bg-white/15 px-3 py-2 text-3xl text-white"
        aria-label="Previous image"
        @click="prevImage"
      >
        ‹
      </button>
      <img :src="selectedImage" :alt="product.name" class="max-h-[85vh] max-w-[90vw] object-contain" />
      <button
        type="button"
        class="absolute right-5 rounded-full bg-white/15 px-3 py-2 text-3xl text-white"
        aria-label="Next image"
        @click="nextImage"
      >
        ›
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { products } from '~/data/products'

const SITE_URL = 'https://www.greenshop.com'

const route = useRoute()
const { addItem } = useCart()

const product = computed(() => products.find(item => item.id === Number(route.params.id)))

// ── Per-product SEO meta ─────────────────────────────────────────
useSeoMeta({
  title: computed(() => product.value?.name ?? 'Product'),
  description: computed(() =>
    product.value
      ? `Buy ${product.value.name} at GreenShop. ${product.value.shortDescription} Category: ${product.value.category}.`
      : 'GreenShop houseplants and accessories.'
  ),
  ogTitle: computed(() => product.value ? `${product.value.name} | GreenShop` : 'GreenShop'),
  ogDescription: computed(() => product.value?.shortDescription ?? ''),
  ogImage: computed(() => product.value ? `${SITE_URL}${product.value.image}` : `${SITE_URL}/images/watering_garden.svg`),
  ogType: 'product',
  robots: 'index, follow'
})

// ── JSON-LD Product schema ───────────────────────────────────────
useHead(
  computed(() => ({
    script: product.value
      ? [
          {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: product.value.name,
              image: product.value.gallery.map(img => `${SITE_URL}${img}`),
              description: product.value.shortDescription,
              sku: product.value.sku,
              category: product.value.category,
              url: `${SITE_URL}/product/${product.value.id}`,
              offers: {
                '@type': 'Offer',
                price: product.value.price,
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock',
                url: `${SITE_URL}/product/${product.value.id}`,
                seller: { '@type': 'Organization', name: 'GreenShop' }
              },
              ...(product.value.oldPrice && {
                aggregateRating: {
                  '@type': 'AggregateRating',
                  ratingValue: product.value.rating,
                  reviewCount: product.value.reviewCount
                }
              })
            })
          }
        ]
      : []
  }))
)
const quantity = ref(1)
const selectedImageIndex = ref(0)
const isLightboxOpen = ref(false)

const galleryImages = computed(() => product.value?.gallery ?? [])
const selectedImage = computed(
  () => galleryImages.value[selectedImageIndex.value] || product.value?.image || ''
)

const increaseQuantity = () => {
  quantity.value += 1
}

const decreaseQuantity = () => {
  quantity.value = Math.max(1, quantity.value - 1)
}

const handleAddToCart = () => {
  if (!product.value) {
    return
  }
  addItem(product.value.id, quantity.value)
}

const nextImage = () => {
  if (!galleryImages.value.length) {
    return
  }
  selectedImageIndex.value =
    (selectedImageIndex.value + 1) % galleryImages.value.length
}

const prevImage = () => {
  if (!galleryImages.value.length) {
    return
  }
  selectedImageIndex.value =
    (selectedImageIndex.value - 1 + galleryImages.value.length) %
    galleryImages.value.length
}

const recommendedProducts = computed(() => {
  if (!product.value) {
    return []
  }

  const related = products.filter(
    item => item.id !== product.value!.id && item.category === product.value!.category
  )

  if (related.length >= 4) {
    return related.slice(0, 4)
  }

  const fallback = products.filter(
    item => item.id !== product.value!.id && !related.some(relatedItem => relatedItem.id === item.id)
  )

  return [...related, ...fallback].slice(0, 4)
})

watch(
  () => route.params.id,
  (newId, oldId) => {
    if (newId === oldId) return
    quantity.value = 1
    selectedImageIndex.value = 0
    isLightboxOpen.value = false
  }
)
</script>
