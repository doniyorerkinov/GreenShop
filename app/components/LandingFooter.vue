<template>
  <footer class="mt-12 bg-white">
    <div class="mx-auto w-full max-w-[1200px] px-4">
      <div class="grid border border-[#EAEAEA] bg-[#FBFBFB] lg:grid-cols-12">
        <div class="grid divide-y divide-[#EAEAEA] sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-8 lg:grid-cols-3">
          <article v-for="item in featureCards" :key="item.title" class="px-5 py-6">
            <img :src="item.icon" :alt="item.title" loading="lazy" decoding="async" class="mb-3 h-20 w-20 object-contain" width="80" height="80" />
            <h3 class="mb-2 text-2xl font-bold text-[#3D3D3D]">{{ item.title }}</h3>
            <p class="max-w-[260px] text-lg leading-8 text-[#727272]">{{ item.description }}</p>
          </article>
        </div>

        <div class="border-t border-[#EAEAEA] px-6 py-6 lg:col-span-4 lg:border-l lg:border-t-0">
          <h3 class="mb-4 text-3xl font-bold text-[#3D3D3D]">Would you like to join newsletters?</h3>
          <form class="mb-4 flex overflow-hidden rounded-md border border-[#EAEAEA] bg-white">
            <input
              type="email"
              placeholder="enter your email address..."
              class="h-12 flex-1 px-4 text-base text-[#A5A5A5] outline-none"
            />
            <button
              type="button"
              class="h-12 rounded-none bg-[#46A358] px-8 text-2xl font-bold text-white transition-colors hover:bg-[#3d8f4d]"
            >
              Join
            </button>
          </form>
          <p class="text-lg leading-8 text-[#727272]">
            We usually post offers and challenges in newsletter. We're your online houseplant destination.
            We offer a wide range of houseplants and accessories shipped directly from our (green)house to yours!
          </p>
        </div>
      </div>

      <div class="grid gap-4 border border-t-0 border-[#EAEAEA] bg-[#ECF6EE] px-5 py-4 md:grid-cols-4 md:items-center">
        <NuxtLink to="/" class="inline-flex">
          <img src="/images/logo.svg" alt="GreenShop" class="h-9 w-auto" width="150" height="35" />
        </NuxtLink>
        <div class="flex items-center gap-2 text-[#3D3D3D]">
          <img src="/images/location.svg" alt="" class="h-5 w-5" width="20" height="20" />
          <p class="text-md ">70 West Buckingham Ave. Farmingdale, NY 11735</p>
        </div>
        <div class="flex items-center gap-2 text-[#3D3D3D]">
          <img src="/images/email.svg" alt="" class="h-5 w-5" width="20" height="20" />
          <a href="mailto:contact@greenshop.com" class="text-md hover:text-[#46A358]">contact@greenshop.com</a>
        </div>
        <div class="flex items-center gap-2 text-[#3D3D3D]">
          <img src="/images/phone.svg" alt="" class="h-5 w-5" width="20" height="20" />
          <a href="tel:+8801911717490" class="text-md hover:text-[#46A358]">+88 01911 717 490</a>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-8 border border-t-0 border-[#EAEAEA] px-5 py-8 sm:grid-cols-4 lg:grid-cols-12">
        <div v-for="column in footerColumns" :key="column.title" class="lg:col-span-3">
          <p class="mb-3 text-lg font-bold text-[#3D3D3D]">{{ column.title }}</p>
          <ul class="space-y-2">
            <li v-for="item in column.links" :key="item.label">
              <NuxtLink :to="item.to" class="text-sm leading-8 text-[#3D3D3D] hover:text-[#46A358]">
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="col-span-2 sm:col-span-4 lg:col-span-3">
          <p class="mb-3 text-lg font-bold text-[#3D3D3D]">Social Media</p>
          <div class="mb-7 flex gap-2">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.href"
              :aria-label="social.name"
              class="transition-colors hover:bg-[#46A3581A]"
            >
              <img :src="social.icon" alt="" loading="lazy" decoding="async" class="h-10 w-10" width="24" height="24" />
            </a>
          </div>

          <p class="mb-3 text-lg font-bold text-[#3D3D3D]">We accept</p>
          <div class="flex flex-wrap items-center gap-2">
            <span
              v-for="payment in payments"
              :key="payment"
              class="rounded bg-[#F5F5F5] px-2 py-1 text-sm leading-8 font-semibold text-[#3D3D3D]"
            >
              {{ payment }}
            </span>
          </div>
        </div>
      </div>

      <p class="border-x border-b border-[#EAEAEA] py-4 text-center text-base text-[#3D3D3D]">
        © 2021 GreenShop. All Rights Reserved.
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const featureCards = [
  {
    title: 'Garden Care',
    icon: '/images/garden_car.svg',
    description: 'We are an online plant shop offering a wide range of cheap and trendy plants.'
  },
  {
    title: 'Plant Renovation',
    icon: '/images/plant_renovation.svg',
    description: 'We are an online plant shop offering a wide range of cheap and trendy plants.'
  },
  {
    title: 'Watering Garden',
    icon: '/images/watering_garden.svg',
    description: 'We are an online plant shop offering a wide range of cheap and trendy plants.'
  }
]

const footerColumns = [
  {
    title: 'My Account',
    links: [
      { label: 'My Account', to: '/account' },
      { label: 'Our stores', to: '/stores' },
      { label: 'Contact us', to: '/contact' },
      { label: 'Career', to: '/career' },
      { label: 'Specials', to: '/specials' }
    ]
  },
  {
    title: 'Help & Guide',
    links: [
      { label: 'Help Center', to: '/help' },
      { label: 'How to Buy', to: '/how-to-buy' },
      { label: 'Shipping & Delivery', to: '/shipping' },
      { label: 'Product Policy', to: '/policy' },
      { label: 'How to Return', to: '/returns' }
    ]
  },
  {
    title: 'Categories',
    links: [
      { label: 'House Plants', to: '/category/house-plants' },
      { label: 'Potter Plants', to: '/category/potter-plants' },
      { label: 'Seeds', to: '/category/seeds' },
      { label: 'Small Plants', to: '/category/small-plants' },
      { label: 'Accessories', to: '/category/accessories' }
    ]
  }
]

const socialLinks = [
  { name: 'Facebook', href: '#', icon: '/images/facebook.svg' },
  { name: 'Instagram', href: '#', icon: '/images/instagram.svg' },
  { name: 'Twitter', href: '#', icon: '/images/twitter.svg' },
  { name: 'LinkedIn', href: '#', icon: '/images/linkedin.svg' },
  { name: 'YouTube', href: '#', icon: '/images/youtube.svg' }
]

const payments = ['PayPal', 'MasterCard', 'VISA', 'American Express']
</script>
