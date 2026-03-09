<template>
  <section class="mx-auto w-full max-w-[1200px] px-4 py-10">
    <p class="mb-8 text-sm text-[#727272]">
      <NuxtLink to="/" class="font-semibold text-[#3D3D3D] hover:text-[#46A358]">Home</NuxtLink>
      <span class="mx-1">/</span>
      <NuxtLink to="/shop" class="font-semibold text-[#3D3D3D] hover:text-[#46A358]">Shop</NuxtLink>
      <span class="mx-1">/</span>
      <span>Shopping Cart</span>
    </p>

    <div class="grid gap-8 lg:grid-cols-12">
      <!-- ─── Product table ─────────────────────────── -->
      <div class="min-w-0 lg:col-span-8">
        <!-- Empty state -->
        <div
          v-if="!cartRows.length"
          class="flex flex-col items-center justify-center rounded-md border border-dashed border-[#EAEAEA] bg-white py-16 text-center"
        >
          <svg viewBox="0 0 64 64" class="mb-4 h-16 w-16 text-[#EAEAEA]" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="32" cy="32" r="28" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M20 26h24l-3 14H23L20 26z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 22h4l2 4M28 40a2 2 0 100 4 2 2 0 000-4zM38 40a2 2 0 100 4 2 2 0 000-4z" />
          </svg>
          <p class="mb-1 text-[15px] font-medium text-[#3D3D3D]">Your cart is empty</p>
          <p class="mb-5 text-[13px] text-[#A5A5A5]">Looks like you haven't added anything yet.</p>
          <NuxtLink
            to="/shop"
            class="inline-block rounded-md bg-[#46A358] px-8 py-2.5 text-sm font-bold text-white hover:bg-[#3d8f4d]"
          >
            Go to Shop
          </NuxtLink>
        </div>

        <!-- Filled table -->
        <div v-else class="overflow-x-auto">
          <table class="w-full min-w-[640px] border-collapse">
            <thead>
              <tr class="border-b border-[#46A35880] text-left text-[15px] font-medium text-[#3D3D3D]">
                <th class="pb-3 font-medium" style="width:44%">Products</th>
                <th class="pb-3 font-medium" style="width:16%">Price</th>
                <th class="pb-3 font-medium" style="width:22%">Quantity</th>
                <th class="pb-3 font-medium" style="width:14%">Total</th>
                <th class="pb-3" style="width:4%"></th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="row in cartRows"
                :key="row.product.id"
                class="border-b border-[#EAEAEA]"
              >
                <!-- Product info -->
                <td class="py-4 pr-4">
                  <div class="flex items-center gap-4">
                    <div class="h-[70px] w-[70px] shrink-0 bg-[#FBFBFB] p-1">
                      <img
                        :src="row.product.image"
                        :alt="row.product.name"
                        class="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <NuxtLink
                        :to="`/product/${row.product.id}`"
                        class="text-[15px] font-medium leading-snug text-[#3D3D3D] hover:text-[#46A358]"
                      >
                        {{ row.product.name }}
                      </NuxtLink>
                      <p class="mt-0.5 text-[13px] text-[#A5A5A5]">SKU: {{ row.product.sku }}</p>
                    </div>
                  </div>
                </td>

                <!-- Price -->
                <td class="py-4 text-[15px] text-[#727272]">
                  ${{ formatMoney(row.product.price) }}
                </td>

                <!-- Quantity -->
                <td class="py-4">
                  <div class="flex items-center gap-3">
                    <button
                      type="button"
                      class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#46A358] text-base font-bold leading-none text-white hover:bg-[#3d8f4d]"
                      @click="decreaseRow(row.product.id, row.quantity)"
                    >
                      −
                    </button>
                    <span class="min-w-[20px] text-center text-[15px] font-medium text-[#3D3D3D]">
                      {{ row.quantity }}
                    </span>
                    <button
                      type="button"
                      class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#46A358] text-base font-bold leading-none text-white hover:bg-[#3d8f4d]"
                      @click="setQuantity(row.product.id, row.quantity + 1)"
                    >
                      +
                    </button>
                  </div>
                </td>

                <!-- Total -->
                <td class="py-4 text-[15px] font-bold text-[#46A358]">
                  ${{ formatMoney(row.total) }}
                </td>

                <!-- Remove -->
                <td class="py-4 text-right">
                  <button
                    type="button"
                    class="text-[#727272] transition-colors hover:text-red-500"
                    aria-label="Remove item"
                    @click="setQuantity(row.product.id, 0)"
                  >
                    <svg viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="none" stroke="currentColor" stroke-width="1.7">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M8 6V4h8v2m-9 0l1 13h6l1-13" />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ─── Totals sidebar ────────────────────────── -->
      <aside class="lg:col-span-4">
        <h2 class="mb-3 text-xl font-bold text-[#3D3D3D]">Cart Totals</h2>

        <div class="border-t border-[#46A35880] pt-4">
          <p class="mb-2 text-[13px] text-[#3D3D3D]">Coupon Apply</p>
          <div class="mb-5 flex overflow-hidden rounded-md border border-[#EAEAEA]">
            <input
              v-model="couponCode"
              type="text"
              placeholder="Enter coupon code here..."
              class="h-11 flex-1 px-3 text-[13px] text-[#A5A5A5] outline-none"
            />
            <button
              type="button"
              class="bg-[#46A358] px-5 text-[13px] font-bold text-white hover:bg-[#3d8f4d]"
            >
              Apply
            </button>
          </div>

          <div class="space-y-3 text-[14px] text-[#3D3D3D]">
            <div class="flex items-center justify-between">
              <span>Subtotal</span>
              <span class="font-semibold">${{ formatMoney(subtotal) }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span>Coupon Discount</span>
              <span class="text-[#727272]">(-) {{ formatMoney(discount) }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span>Shipping</span>
              <div class="text-right">
                <p class="font-semibold">${{ formatMoney(shipping) }}</p>
                <p class="text-xs text-[#46A358]">View shipping charge</p>
              </div>
            </div>
          </div>

          <div class="mt-4 flex items-center justify-between border-t border-[#EAEAEA] pt-3 text-[15px] font-semibold text-[#3D3D3D]">
            <span>Total</span>
            <span class="text-lg font-bold text-[#46A358]">${{ formatMoney(total) }}</span>
          </div>

          <NuxtLink
            to="/checkout"
            class="mt-5 block w-full rounded-md bg-[#46A358] py-3 text-center text-[14px] font-bold text-white hover:bg-[#3d8f4d]"
          >
            Proceed To Checkout
          </NuxtLink>
          <NuxtLink
            to="/shop"
            class="mt-3 block text-center text-[13px] text-[#46A358] hover:underline"
          >
            Continue Shopping
          </NuxtLink>
        </div>
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
import { products } from '~/data/products'

useSeoMeta({
  title: 'Shopping Cart',
  robots: 'noindex, nofollow'
})

const { items, setQuantity } = useCart()
const couponCode = ref('')

const cartRows = computed(() =>
  Object.entries(items.value)
    .map(([productId, quantity]) => {
      const product = products.find(item => item.id === Number(productId))
      if (!product || quantity <= 0) return null
      return { product, quantity, total: product.price * quantity }
    })
    .filter((row): row is NonNullable<typeof row> => row !== null)
)

const subtotal = computed(() =>
  cartRows.value.reduce((sum, row) => sum + row.total, 0)
)
const discount = computed(() => 0)
const shipping = computed(() => (cartRows.value.length ? 16 : 0))
const total = computed(() => subtotal.value - discount.value + shipping.value)

const decreaseRow = (productId: number, current: number) => {
  setQuantity(productId, Math.max(0, current - 1))
}

const formatMoney = (value: number) =>
  value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
</script>
