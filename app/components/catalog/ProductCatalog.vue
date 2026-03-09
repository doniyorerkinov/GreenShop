<template>
  <section class="mx-auto mt-6 w-full max-w-[1200px] px-4 pb-10 sm:mt-10">
    <!-- Mobile filter toggle -->
    <div class="mb-4 lg:hidden">
      <button
        type="button"
        class="flex items-center gap-2 rounded-md border border-[#46A358] px-4 py-2 text-sm font-medium text-[#46A358]"
        @click="filtersOpen = !filtersOpen"
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 4h18M7 12h10M11 20h2" />
        </svg>
        {{ filtersOpen ? 'Hide Filters' : 'Show Filters' }}
      </button>
    </div>

    <div class="grid gap-8 lg:grid-cols-12">
      <aside class="lg:col-span-3" :class="{ 'hidden lg:block': !filtersOpen }">
        <div class="space-y-8 rounded-md bg-[#FBFBFB] p-5">
          <div>
            <h3 class="mb-4 text-2xl font-bold text-[#3D3D3D]">Categories</h3>
            <ul class="space-y-2">
              <li>
                <button
                  type="button"
                  class="flex w-full items-center justify-between text-left text-xl"
                  :class="selectedCategory === 'All' ? 'font-bold text-[#46A358]' : 'text-[#3D3D3D]'"
                  @click="selectedCategory = 'All'"
                >
                  <span>All Plants</span>
                  <span>({{ products.length }})</span>
                </button>
              </li>
              <li v-for="item in categoryItems" :key="item.name">
                <button
                  type="button"
                  class="flex w-full items-center justify-between text-left text-xl"
                  :class="selectedCategory === item.name ? 'font-bold text-[#46A358]' : 'text-[#3D3D3D]'"
                  @click="selectedCategory = item.name"
                >
                  <span>{{ item.name }}</span>
                  <span>({{ item.count }})</span>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 class="mb-4 text-2xl font-bold text-[#3D3D3D]">Price Range</h3>
            <div class="space-y-3">
              <input
                v-model.number="minPrice"
                type="range"
                :min="priceBounds.min"
                :max="priceBounds.max"
                class="h-2 w-full accent-[#46A358]"
                @input="onMinPriceChange"
              />
              <input
                v-model.number="maxPrice"
                type="range"
                :min="priceBounds.min"
                :max="priceBounds.max"
                class="h-2 w-full accent-[#46A358]"
                @input="onMaxPriceChange"
              />
              <p class="text-lg text-[#3D3D3D]">
                Price:
                <span class="font-bold text-[#46A358]">${{ minPrice }} - ${{ maxPrice }}</span>
              </p>
              <button
                type="button"
                class="rounded-md bg-[#46A358] px-6 py-2 text-lg font-bold text-white hover:bg-[#3d8f4d]"
                @click="resetFilters"
              >
                Filter
              </button>
            </div>
          </div>

          <div>
            <h3 class="mb-4 text-2xl font-bold text-[#3D3D3D]">Size</h3>
            <ul class="space-y-2">
              <li v-for="size in sizeOptions" :key="size">
                <button
                  type="button"
                  class="flex w-full items-center justify-between text-left text-xl"
                  :class="selectedSize === size ? 'font-bold text-[#46A358]' : 'text-[#3D3D3D]'"
                  @click="selectedSize = size"
                >
                  <span>{{ size }}</span>
                  <span>({{ getSizeCount(size) }})</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </aside>

      <div class="lg:col-span-9">
        <div class="mb-7 flex flex-col gap-4 border-b border-[#EAEAEA] pb-3 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex items-center gap-7">
            <button
              v-for="tab in tabs"
              :key="tab.value"
              type="button"
              class="border-b-2 pb-2 text-xl"
              :class="activeTab === tab.value ? 'border-[#46A358] font-bold text-[#46A358]' : 'border-transparent text-[#3D3D3D]'"
              @click="activeTab = tab.value"
            >
              {{ tab.label }}
            </button>
          </div>

          <label class="flex items-center gap-2 text-lg text-[#3D3D3D]">
            <span>Sort by:</span>
            <select v-model="sortBy" class="rounded-md border border-[#EAEAEA] bg-white px-3 py-1.5 text-base outline-none">
              <option value="default">Default sorting</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </label>
        </div>

        <div v-if="pagedProducts.length" class="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="item in pagedProducts" :key="item.id" class="group">
            <NuxtLink :to="`/product/${item.id}`" class="block bg-[#FBFBFB] px-6 pb-4 pt-2">
              <div class="relative mb-4 flex h-[180px] items-center justify-center sm:h-[240px] lg:h-[280px]">
                <span v-if="item.isSale" class="absolute left-0 top-2 rounded bg-[#46A358] px-2 py-1 text-sm font-medium text-white">
                  13% OFF
                </span>
                <img :src="item.image" :alt="item.name" loading="lazy" decoding="async" class="h-full w-full object-contain" width="250" height="250" />
              </div>
              <h3 class="text-base text-[#3D3D3D] sm:text-[18px] lg:text-[22px]">{{ item.name }}</h3>
              <div class="mt-1 flex items-center gap-2">
                <p class="text-lg font-bold text-[#46A358] sm:text-2xl lg:text-[26px]">${{ item.price.toFixed(2) }}</p>
                <p v-if="item.oldPrice" class="text-sm text-[#A5A5A5] line-through sm:text-base">${{ item.oldPrice.toFixed(2) }}</p>
              </div>
            </NuxtLink>
          </article>
        </div>

        <div v-else class="rounded-md border border-dashed border-[#EAEAEA] bg-white p-10 text-center text-[#727272]">
          No products matched your filters.
        </div>

        <div class="mt-10 flex items-center justify-end gap-3">
          <button
            type="button"
            class="rounded border border-[#EAEAEA] px-3 py-1.5 text-sm text-[#3D3D3D] disabled:opacity-50"
            :disabled="currentPage === 1"
            @click="currentPage--"
          >
            Prev
          </button>
          <button
            v-for="page in totalPages"
            :key="page"
            type="button"
            class="h-9 w-9 rounded border text-sm font-medium"
            :class="page === currentPage ? 'border-[#46A358] bg-[#46A358] text-white' : 'border-[#EAEAEA] text-[#3D3D3D]'"
            @click="currentPage = page"
          >
            {{ page }}
          </button>
          <button
            type="button"
            class="rounded border border-[#EAEAEA] px-3 py-1.5 text-sm text-[#3D3D3D] disabled:opacity-50"
            :disabled="currentPage === totalPages"
            @click="currentPage++"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { priceBounds, products } from '~/data/products'

type TabValue = 'all' | 'new' | 'sale'
type SortValue = 'default' | 'price-asc' | 'price-desc' | 'name-asc'

const tabs: { label: string; value: TabValue }[] = [
  { label: 'All Plants', value: 'all' },
  { label: 'New Arrivals', value: 'new' },
  { label: 'Sale', value: 'sale' }
]

const sizeOptions = ['All', 'S', 'M', 'L', 'XL'] as const

const filtersOpen = ref(false)
const activeTab = ref<TabValue>('all')
const selectedCategory = ref('All')
const selectedSize = ref<(typeof sizeOptions)[number]>('All')
const sortBy = ref<SortValue>('default')
const minPrice = ref(Math.floor(priceBounds.min))
const maxPrice = ref(Math.ceil(priceBounds.max))
const currentPage = ref(1)
const perPage = 9

const categoryItems = computed(() => {
  const grouped = new Map<string, number>()
  for (const item of products) {
    grouped.set(item.category, (grouped.get(item.category) || 0) + 1)
  }
  return Array.from(grouped.entries()).map(([name, count]) => ({ name, count }))
})

const getSizeCount = (size: (typeof sizeOptions)[number]) => {
  if (size === 'All') {
    return products.length
  }
  return products.filter(product => product.sizes.includes(size)).length
}

const filteredProducts = computed(() => {
  return products.filter(item => {
    const tabMatch =
      activeTab.value === 'all'
        ? true
        : activeTab.value === 'new'
          ? item.isNew
          : item.isSale

    const categoryMatch =
      selectedCategory.value === 'All' || item.category === selectedCategory.value

    const sizeMatch =
      selectedSize.value === 'All' || item.sizes.includes(selectedSize.value)

    const priceMatch = item.price >= minPrice.value && item.price <= maxPrice.value

    return tabMatch && categoryMatch && sizeMatch && priceMatch
  })
})

const sortedProducts = computed(() => {
  const result = [...filteredProducts.value]
  switch (sortBy.value) {
    case 'price-asc':
      return result.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return result.sort((a, b) => b.price - a.price)
    case 'name-asc':
      return result.sort((a, b) => a.name.localeCompare(b.name))
    default:
      return result
  }
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(sortedProducts.value.length / perPage))
)

const pagedProducts = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return sortedProducts.value.slice(start, start + perPage)
})

const onMinPriceChange = () => {
  if (minPrice.value > maxPrice.value) {
    minPrice.value = maxPrice.value
  }
}

const onMaxPriceChange = () => {
  if (maxPrice.value < minPrice.value) {
    maxPrice.value = minPrice.value
  }
}

const resetFilters = () => {
  minPrice.value = Math.floor(priceBounds.min)
  maxPrice.value = Math.ceil(priceBounds.max)
  selectedCategory.value = 'All'
  selectedSize.value = 'All'
  activeTab.value = 'all'
  sortBy.value = 'default'
}

watch(
  [activeTab, selectedCategory, selectedSize, minPrice, maxPrice, sortBy],
  () => {
    currentPage.value = 1
  }
)

watch(totalPages, value => {
  if (currentPage.value > value) {
    currentPage.value = value
  }
})
</script>
