<template>
  <section class="mx-auto w-full max-w-[1200px] px-4 py-10">
    <!-- Breadcrumb -->
    <p class="mb-8 text-sm text-[#727272]">
      <NuxtLink to="/" class="font-semibold text-[#3D3D3D] hover:text-[#46A358]">Home</NuxtLink>
      <span class="mx-1">/</span>
      <NuxtLink to="/shop" class="font-semibold text-[#3D3D3D] hover:text-[#46A358]">Shop</NuxtLink>
      <span class="mx-1">/</span>
      <NuxtLink to="/cart" class="font-semibold text-[#3D3D3D] hover:text-[#46A358]">Shopping Cart</NuxtLink>
      <span class="mx-1">/</span>
      <span>Checkout</span>
    </p>

    <div class="grid gap-10 lg:grid-cols-[1fr_420px]">
      <!-- ── LEFT: Billing form ─────────────────────── -->
      <div>
        <h2 class="mb-6 text-[18px] font-bold text-[#3D3D3D]">Billing Address</h2>

        <form @submit.prevent="placeOrder">
          <!-- First / Last name -->
          <div class="mb-4 grid grid-cols-2 gap-4">
            <div>
              <label for="co-first-name" class="mb-1 block text-[13px] text-[#3D3D3D]">
                First Name <span class="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="co-first-name"
                v-model="form.firstName"
                type="text"
                required
                aria-required="true"
                class="h-10 w-full rounded border border-[#EAEAEA] px-3 text-[13px] outline-none focus:border-[#46A358]"
              />
            </div>
            <div>
              <label for="co-last-name" class="mb-1 block text-[13px] text-[#3D3D3D]">
                Last Name <span class="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="co-last-name"
                v-model="form.lastName"
                type="text"
                required
                aria-required="true"
                class="h-10 w-full rounded border border-[#EAEAEA] px-3 text-[13px] outline-none focus:border-[#46A358]"
              />
            </div>
          </div>

          <!-- Country / Town -->
          <div class="mb-4 grid grid-cols-2 gap-4">
            <div>
              <label for="co-country" class="mb-1 block text-[13px] text-[#3D3D3D]">
                Country / Region <span class="text-red-500" aria-hidden="true">*</span>
              </label>
              <div class="relative">
                <select
                  id="co-country"
                  v-model="form.country"
                  required
                  aria-required="true"
                  class="h-10 w-full appearance-none rounded border border-[#EAEAEA] bg-white px-3 pr-8 text-[13px] text-[#A5A5A5] outline-none focus:border-[#46A358]"
                >
                  <option value="" disabled>Select a country / region</option>
                  <option v-for="c in countries" :key="c.code" :value="c.code">{{ c.name }}</option>
                </select>
                <svg class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#727272]" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
                </svg>
              </div>
            </div>
            <div>
              <label for="co-city" class="mb-1 block text-[13px] text-[#3D3D3D]">
                Town / City <span class="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="co-city"
                v-model="form.city"
                type="text"
                required
                aria-required="true"
                class="h-10 w-full rounded border border-[#EAEAEA] px-3 text-[13px] outline-none focus:border-[#46A358]"
              />
            </div>
          </div>

          <!-- Street address (two fields) -->
          <div class="mb-4">
            <label for="co-street" class="mb-1 block text-[13px] text-[#3D3D3D]">
              Street Address <span class="text-red-500" aria-hidden="true">*</span>
            </label>
            <div class="grid grid-cols-2 gap-4">
              <input
                id="co-street"
                v-model="form.streetAddress"
                type="text"
                placeholder="House number and street name"
                required
                aria-required="true"
                class="h-10 w-full rounded border border-[#EAEAEA] px-3 text-[13px] placeholder-[#C4C4C4] outline-none focus:border-[#46A358]"
              />
              <input
                v-model="form.streetAddress2"
                type="text"
                aria-label="Apartment, suite, unit, etc. (optional)"
                placeholder="Appartment, suite, unit, etc. (optional)"
                class="h-10 w-full rounded border border-[#EAEAEA] px-3 text-[13px] placeholder-[#C4C4C4] outline-none focus:border-[#46A358]"
              />
            </div>
          </div>

          <!-- State / Zip -->
          <div class="mb-4 grid grid-cols-2 gap-4">
            <div>
              <label for="co-state" class="mb-1 block text-[13px] text-[#3D3D3D]">
                State <span class="text-red-500" aria-hidden="true">*</span>
              </label>
              <div class="relative">
                <select
                  id="co-state"
                  v-model="form.state"
                  required
                  aria-required="true"
                  class="h-10 w-full appearance-none rounded border border-[#EAEAEA] bg-white px-3 pr-8 text-[13px] text-[#A5A5A5] outline-none focus:border-[#46A358]"
                >
                  <option value="" disabled>Select a state</option>
                  <option v-for="s in states" :key="s" :value="s">{{ s }}</option>
                </select>
                <svg class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#727272]" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
                </svg>
              </div>
            </div>
            <div>
              <label for="co-zip" class="mb-1 block text-[13px] text-[#3D3D3D]">
                Zip <span class="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="co-zip"
                v-model="form.zip"
                type="text"
                required
                aria-required="true"
                class="h-10 w-full rounded border border-[#EAEAEA] px-3 text-[13px] outline-none focus:border-[#46A358]"
              />
            </div>
          </div>

          <!-- Email / Phone -->
          <div class="mb-4 grid grid-cols-2 gap-4">
            <div>
              <label for="co-email" class="mb-1 block text-[13px] text-[#3D3D3D]">
                Email address <span class="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="co-email"
                v-model="form.email"
                type="email"
                required
                aria-required="true"
                class="h-10 w-full rounded border border-[#EAEAEA] px-3 text-[13px] outline-none focus:border-[#46A358]"
              />
            </div>
            <div>
              <label for="co-phone" class="mb-1 block text-[13px] text-[#3D3D3D]">
                Phone Number <span class="text-red-500" aria-hidden="true">*</span>
              </label>
              <div class="flex h-10 overflow-hidden rounded border border-[#EAEAEA] focus-within:border-[#46A358]">
                <div class="relative flex shrink-0 items-center border-r border-[#EAEAEA] bg-white">
                  <select
                    v-model="form.phoneCode"
                    aria-label="Phone dial code"
                    class="h-full appearance-none bg-transparent py-0 pl-2 pr-5 text-[13px] outline-none"
                  >
                    <option v-for="d in dialCodes" :key="d.code" :value="d.code">{{ d.code }}</option>
                  </select>
                  <svg class="pointer-events-none absolute right-0.5 h-3.5 w-3.5 text-[#727272]" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
                  </svg>
                </div>
                <input
                  id="co-phone"
                  v-model="form.phone"
                  type="tel"
                  required
                  aria-required="true"
                  class="h-full flex-1 px-3 text-[13px] outline-none"
                />
              </div>
            </div>
          </div>

          <!-- Ship to different address -->
          <button
            type="button"
            class="mb-6 flex items-center gap-2 text-[13px] text-[#3D3D3D]"
            @click="shipToDifferent = !shipToDifferent"
          >
            <span
              class="flex h-5 w-5 items-center justify-center rounded-full border-2"
              :class="shipToDifferent ? 'border-[#46A358] bg-white' : 'border-[#EAEAEA] bg-white'"
            >
              <span v-if="shipToDifferent" class="h-2.5 w-2.5 rounded-full bg-[#46A358]" />
            </span>
            Ship to a different address?
          </button>

          <!-- Shipping address fields (conditional) -->
          <div v-if="shipToDifferent" class="mb-6 rounded-md border border-[#EAEAEA] p-4">
            <div class="mb-4 grid grid-cols-2 gap-4">
              <div>
                <label class="mb-1 block text-[13px] text-[#3D3D3D]">First Name</label>
                <input v-model="shipForm.firstName" type="text" class="h-10 w-full rounded border border-[#EAEAEA] px-3 text-[13px] outline-none focus:border-[#46A358]" />
              </div>
              <div>
                <label class="mb-1 block text-[13px] text-[#3D3D3D]">Last Name</label>
                <input v-model="shipForm.lastName" type="text" class="h-10 w-full rounded border border-[#EAEAEA] px-3 text-[13px] outline-none focus:border-[#46A358]" />
              </div>
            </div>
            <div class="mb-4">
              <label class="mb-1 block text-[13px] text-[#3D3D3D]">Street Address</label>
              <input v-model="shipForm.streetAddress" type="text" placeholder="House number and street name" class="h-10 w-full rounded border border-[#EAEAEA] px-3 text-[13px] placeholder-[#C4C4C4] outline-none focus:border-[#46A358]" />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="mb-1 block text-[13px] text-[#3D3D3D]">Town / City</label>
                <input v-model="shipForm.city" type="text" class="h-10 w-full rounded border border-[#EAEAEA] px-3 text-[13px] outline-none focus:border-[#46A358]" />
              </div>
              <div>
                <label class="mb-1 block text-[13px] text-[#3D3D3D]">Zip</label>
                <input v-model="shipForm.zip" type="text" class="h-10 w-full rounded border border-[#EAEAEA] px-3 text-[13px] outline-none focus:border-[#46A358]" />
              </div>
            </div>
          </div>

          <!-- Order notes -->
          <div class="mb-2">
            <label class="mb-1 block text-[13px] text-[#3D3D3D]">Order notes (optional)</label>
            <textarea
              v-model="form.notes"
              rows="5"
              class="w-full resize-none rounded border border-[#EAEAEA] px-3 py-2 text-[13px] outline-none focus:border-[#46A358]"
            />
          </div>
        </form>
      </div>

      <!-- ── RIGHT: Order summary + payment ───────────── -->
      <div>
        <h2 class="mb-4 text-[18px] font-bold text-[#3D3D3D]">Your Order</h2>

        <!-- Order table -->
        <div class="rounded-md border border-[#EAEAEA]">
          <!-- Header -->
          <div class="flex justify-between border-b border-[#EAEAEA] px-4 py-3 text-[13px] font-semibold text-[#3D3D3D]">
            <span>Products</span>
            <span>Subtotal</span>
          </div>

          <!-- Rows -->
          <div v-if="cartRows.length">
            <div
              v-for="row in cartRows"
              :key="row.product.id"
              class="flex items-center gap-3 border-b border-[#EAEAEA] px-4 py-3"
            >
              <div class="h-14 w-14 shrink-0 bg-[#FBFBFB] p-1">
                <img :src="row.product.image" :alt="row.product.name" class="h-full w-full object-contain" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="truncate text-[13px] font-medium text-[#3D3D3D]">{{ row.product.name }}</p>
                <p class="text-[12px] text-[#A5A5A5]">SKU: {{ row.product.sku }}</p>
              </div>
              <span class="shrink-0 text-[13px] text-[#727272]">(x{{ row.quantity }})</span>
              <span class="shrink-0 text-[13px] font-bold text-[#46A358]">${{ formatMoney(row.total) }}</span>
            </div>
          </div>
          <div v-else class="px-4 py-6 text-center text-[13px] text-[#727272]">
            No items in cart.
            <NuxtLink to="/shop" class="ml-1 text-[#46A358] hover:underline">Go shopping</NuxtLink>
          </div>

          <!-- Coupon link -->
          <div class="flex justify-end border-b border-[#EAEAEA] px-4 py-3 text-[12px]">
            <span class="text-[#727272]">Have a coupon code?</span>
            <button
              type="button"
              class="ml-1 text-[#46A358] hover:underline"
              @click="couponOpen = !couponOpen"
            >
              Click here
            </button>
          </div>
          <div v-if="couponOpen" class="flex border-b border-[#EAEAEA] px-4 py-3 gap-2">
            <input
              v-model="couponCode"
              type="text"
              placeholder="Enter coupon code…"
              class="h-9 flex-1 rounded border border-[#EAEAEA] px-3 text-[13px] outline-none focus:border-[#46A358]"
            />
            <button type="button" class="rounded bg-[#46A358] px-4 text-[13px] font-bold text-white hover:bg-[#3d8f4d]">
              Apply
            </button>
          </div>

          <!-- Totals -->
          <div class="space-y-2 px-4 py-4 text-[13px] text-[#3D3D3D]">
            <div class="flex justify-between">
              <span>Subtotal</span>
              <span class="font-semibold">${{ formatMoney(subtotal) }}</span>
            </div>
            <div class="flex justify-between">
              <span>Coupon Discount</span>
              <span class="text-[#727272]">(-) {{ formatMoney(discount) }}</span>
            </div>
            <div class="flex justify-between">
              <span>Shiping</span>
              <div class="text-right">
                <p class="font-semibold">${{ formatMoney(shipping) }}</p>
                <p class="text-[11px] text-[#46A358]">View shipping charge</p>
              </div>
            </div>
            <div class="flex justify-between border-t border-[#EAEAEA] pt-3 text-[15px] font-bold">
              <span class="text-[#3D3D3D]">Total</span>
              <span class="text-[#46A358]">${{ formatMoney(total) }}</span>
            </div>
          </div>
        </div>

        <!-- Payment Method -->
        <div class="mt-6">
          <h3 class="mb-3 text-[15px] font-bold text-[#3D3D3D]">Payment Method</h3>

          <div class="space-y-2">
            <!-- Card payments -->
            <label
              class="flex cursor-pointer items-center gap-3 rounded border px-4 py-3 transition-colors"
              :class="paymentMethod === 'card' ? 'border-[#46A358] bg-[#F5FBF6]' : 'border-[#EAEAEA] bg-white'"
            >
              <input v-model="paymentMethod" type="radio" value="card" class="sr-only" />
              <span
                class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors"
                :class="paymentMethod === 'card' ? 'border-[#46A358]' : 'border-[#EAEAEA]'"
              >
                <span v-if="paymentMethod === 'card'" class="h-2.5 w-2.5 rounded-full bg-[#46A358]" />
              </span>
              <div class="flex items-center gap-2">
                <img src="/images/payment/paypal.png" alt="PayPal" class="h-5 object-contain" />
                <img src="/images/payment/png-mastercard-payment-logo-icon-701751695036654sl5blladjo.png" alt="MasterCard" class="h-5 object-contain" />
                <span class="rounded border border-[#1A1F71] px-2 py-0.5 text-[11px] font-extrabold italic tracking-wider text-[#1A1F71]">VISA</span>
                <span class="rounded bg-[#2671b9] px-2 py-0.5 text-[10px] font-bold text-white leading-tight">AMERICAN<br />EXPRESS</span>
              </div>
            </label>

            <!-- Direct bank transfer -->
            <label
              class="flex cursor-pointer items-center gap-3 rounded border px-4 py-3 transition-colors"
              :class="paymentMethod === 'bank' ? 'border-[#46A358] bg-[#F5FBF6]' : 'border-[#EAEAEA] bg-white'"
            >
              <input v-model="paymentMethod" type="radio" value="bank" class="sr-only" />
              <span
                class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors"
                :class="paymentMethod === 'bank' ? 'border-[#46A358]' : 'border-[#EAEAEA]'"
              >
                <span v-if="paymentMethod === 'bank'" class="h-2.5 w-2.5 rounded-full bg-[#46A358]" />
              </span>
              <span class="text-[13px] text-[#3D3D3D]">Direct bank transfer</span>
            </label>

            <!-- Cash on delivery -->
            <label
              class="flex cursor-pointer items-center gap-3 rounded border px-4 py-3 transition-colors"
              :class="paymentMethod === 'cod' ? 'border-[#46A358] bg-[#F5FBF6]' : 'border-[#EAEAEA] bg-white'"
            >
              <input v-model="paymentMethod" type="radio" value="cod" class="sr-only" />
              <span
                class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors"
                :class="paymentMethod === 'cod' ? 'border-[#46A358]' : 'border-[#EAEAEA]'"
              >
                <span v-if="paymentMethod === 'cod'" class="h-2.5 w-2.5 rounded-full bg-[#46A358]" />
              </span>
              <span class="text-[13px] text-[#3D3D3D]">Cash on delivery</span>
            </label>
          </div>

          <button
            type="submit"
            class="mt-5 w-full rounded-md bg-[#46A358] py-3 text-[15px] font-bold text-white hover:bg-[#3d8f4d] disabled:cursor-not-allowed disabled:opacity-60"
            :disabled="!cartRows.length"
            @click="placeOrder"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { products } from '~/data/products'

useSeoMeta({
  title: 'Checkout',
  robots: 'noindex, nofollow'
})

const { items, clearCart } = useCart()
const { open: openOrderModal } = useOrderModal()

/* ── Cart rows ───────────────────────────────────── */
const cartRows = computed(() =>
  Object.entries(items.value)
    .map(([productId, quantity]) => {
      const product = products.find(p => p.id === Number(productId))
      if (!product || quantity <= 0) return null
      return { product, quantity, total: product.price * quantity }
    })
    .filter((r): r is NonNullable<typeof r> => r !== null)
)

const subtotal = computed(() => cartRows.value.reduce((s, r) => s + r.total, 0))
const discount = computed(() => 0)
const shipping = computed(() => (cartRows.value.length ? 16 : 0))
const total = computed(() => subtotal.value - discount.value + shipping.value)

const formatMoney = (v: number) =>
  v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/* ── Coupon ─────────────────────────────────────── */
const couponOpen = ref(false)
const couponCode = ref('')

/* ── Payment ────────────────────────────────────── */
const paymentMethod = ref<'card' | 'bank' | 'cod'>('cod')

/* ── Ship to different address ───────────────────── */
const shipToDifferent = ref(false)

/* ── Form state ─────────────────────────────────── */
const form = reactive({
  firstName: '',
  lastName: '',
  country: '',
  city: '',
  streetAddress: '',
  streetAddress2: '',
  state: '',
  zip: '',
  email: '',
  phoneCode: '+966',
  phone: '',
  notes: ''
})

const shipForm = reactive({
  firstName: '',
  lastName: '',
  streetAddress: '',
  city: '',
  zip: ''
})

/* ── Static data ─────────────────────────────────── */
const countries = [
  { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'SA', name: 'Saudi Arabia' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'TR', name: 'Turkey' },
  { code: 'IN', name: 'India' },
  { code: 'AU', name: 'Australia' },
  { code: 'CA', name: 'Canada' }
]

const states = [
  'Alabama', 'Alaska', 'Arizona', 'California', 'Colorado',
  'Florida', 'Georgia', 'Illinois', 'New York', 'Texas',
  'Washington', 'Other'
]

const dialCodes = [
  { code: '+966' }, { code: '+1' }, { code: '+44' }, { code: '+971' },
  { code: '+49' }, { code: '+33' }, { code: '+90' }, { code: '+91' },
  { code: '+61' }, { code: '+86' }
]

/* ── Submit ──────────────────────────────────────── */
const placeOrder = () => {
  if (!cartRows.value.length) return

  const now = new Date()
  const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, ' ')
  const orderNumber = String(10000000 + Math.floor(Math.random() * 89999999))

  openOrderModal({
    orderNumber,
    date: dateStr,
    total: total.value,
    paymentMethod: paymentMethod.value,
    shipping: shipping.value,
    rows: cartRows.value.map(r => ({
      image: r.product.image,
      name: r.product.name,
      sku: r.product.sku,
      quantity: r.quantity,
      total: r.total
    }))
  })

  clearCart()
}
</script>
