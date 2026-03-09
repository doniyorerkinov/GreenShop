<template>
  <Teleport to="body">
    <Transition name="order-modal">
      <div
        v-if="isOpen && order"
        class="fixed inset-0 z-[300] flex items-center justify-center bg-black/40 px-4 py-6"
        @click.self="close"
      >
        <div class="relative w-full max-w-[520px] overflow-hidden rounded-xl bg-white shadow-2xl">
          <!-- Close -->
          <button
            type="button"
            class="absolute right-4 top-4 z-10 text-[#727272] transition-colors hover:text-[#3D3D3D]"
            aria-label="Close"
            @click="close"
          >
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- ── Hero (light green) ────────────────── -->
          <div class="flex flex-col items-center bg-[#F0FAF2] px-6 py-6 sm:px-8 sm:py-8">
            <img src="/images/thank_you.svg" alt="Thank you" class="mb-4 h-20 w-20 object-contain" width="80" height="80" />
            <p class="text-[15px] text-[#3D3D3D]">Your order has been received</p>
          </div>

          <!-- ── Order meta bar ───────────────────── -->
          <div class="grid grid-cols-2 divide-x divide-y divide-[#EAEAEA] border-b border-[#EAEAEA] bg-white text-[12px] sm:grid-cols-4 sm:divide-y-0">
            <div class="px-3 py-3 sm:px-4 sm:py-4">
              <p class="mb-1 text-[#727272]">Order Number</p>
              <p class="font-bold text-[#3D3D3D]">{{ order.orderNumber }}</p>
            </div>
            <div class="px-3 py-3 sm:px-4 sm:py-4">
              <p class="mb-1 text-[#727272]">Date</p>
              <p class="font-bold text-[#3D3D3D]">{{ order.date }}</p>
            </div>
            <div class="px-3 py-3 sm:px-4 sm:py-4">
              <p class="mb-1 text-[#727272]">Total</p>
              <p class="font-bold text-[#3D3D3D]">{{ formatMoney(order.total) }}</p>
            </div>
            <div class="px-3 py-3 sm:px-4 sm:py-4">
              <p class="mb-1 text-[#727272]">Payment Method</p>
              <p class="font-bold text-[#3D3D3D]">{{ formatPayment(order.paymentMethod) }}</p>
            </div>
          </div>

          <!-- ── Order details ────────────────────── -->
          <div class="max-h-[320px] overflow-y-auto px-6 py-5">
            <p class="mb-3 text-[14px] font-bold text-[#3D3D3D]">Order Details</p>

            <!-- Table head -->
            <div class="mb-2 flex items-center border-b border-[#EAEAEA] pb-2 text-[12px] font-semibold text-[#3D3D3D]">
              <span class="flex-1">Products</span>
              <span class="w-16 text-center">Qty</span>
              <span class="w-20 text-right">Subtotal</span>
            </div>

            <!-- Product rows -->
            <div
              v-for="row in order.rows"
              :key="row.sku"
              class="flex items-center gap-3 border-b border-[#F5F5F5] py-3"
            >
              <div class="h-12 w-12 shrink-0 bg-[#FBFBFB] p-1">
                <img :src="row.image" :alt="row.name" class="h-full w-full object-contain" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="truncate text-[13px] font-medium text-[#3D3D3D]">{{ row.name }}</p>
                <p class="text-[11px] text-[#A5A5A5]">SKU: {{ row.sku }}</p>
              </div>
              <span class="w-16 shrink-0 text-center text-[12px] text-[#727272]">(x{{ row.quantity }})</span>
              <span class="w-20 shrink-0 text-right text-[13px] font-bold text-[#46A358]">
                ${{ formatMoney(row.total) }}
              </span>
            </div>

            <!-- Shipping -->
            <div class="mt-2 flex justify-between py-2 text-[13px] text-[#3D3D3D]">
              <span>Shiping</span>
              <span class="font-semibold">${{ formatMoney(order.shipping) }}</span>
            </div>

            <!-- Total -->
            <div class="flex justify-between border-t border-[#EAEAEA] pt-3 text-[14px] font-bold">
              <span class="text-[#3D3D3D]">Total</span>
              <span class="text-[#46A358]">${{ formatMoney(order.total) }}</span>
            </div>
          </div>

          <!-- ── Footer ───────────────────────────── -->
          <div class="border-t border-[#EAEAEA] px-6 pb-7 pt-4 text-center">
            <p class="mb-5 text-[12px] leading-5 text-[#727272]">
              Your order is currently being processed. You will receive an order
              confirmation email shortly with the expected delivery date for your items.
            </p>
            <button
              type="button"
              class="rounded-md bg-[#46A358] px-10 py-3 text-[14px] font-bold text-white hover:bg-[#3d8f4d]"
              @click="handleTrack"
            >
              Track your order
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const { isOpen, order, close, formatPayment } = useOrderModal()

const formatMoney = (v: number) =>
  v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const handleTrack = () => {
  close()
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') close()
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
.order-modal-enter-active,
.order-modal-leave-active {
  transition: opacity 0.2s ease;
}
.order-modal-enter-from,
.order-modal-leave-to {
  opacity: 0;
}
.order-modal-enter-active > div,
.order-modal-leave-active > div {
  transition: transform 0.2s ease;
}
.order-modal-enter-from > div,
.order-modal-leave-to > div {
  transform: scale(0.95) translateY(-8px);
}
</style>
