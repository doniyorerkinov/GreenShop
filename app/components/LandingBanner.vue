<template>
  <section class="px-4 pt-3">
    <div class="mx-auto w-full max-w-[1200px]">
      <Swiper
        :modules="[Pagination, Autoplay]"
        :slides-per-view="1"
        :pagination="{ clickable: true }"
        :autoplay="{ delay: 3500, disableOnInteraction: false }"
        :loop="true"
        class="landing-swiper"
      >
        <SwiperSlide v-for="slide in slides" :key="slide.id">
          <div class="grid min-h-[300px] grid-cols-1 items-center bg-[#F5F5F5] px-5 py-6 sm:min-h-[380px] sm:px-8 lg:min-h-[430px] lg:grid-cols-2 lg:px-10">
            <!-- Text -->
            <div class="order-2 lg:order-1">
              <p class="mb-2 text-[10px] font-medium uppercase tracking-[2px] text-[#3D3D3D] sm:text-xs">
                Welcome to GreenShop
              </p>
              <h1 class="mb-3 text-2xl font-extrabold uppercase leading-[1.1] text-[#3D3D3D] sm:text-4xl lg:text-5xl">
                {{ slide.titleTop }}
                <br />
                {{ slide.titleBottom }}
                <span class="text-[#46A358]">{{ slide.highlight }}</span>
              </h1>
              <p class="mb-5 max-w-[480px] text-xs leading-5 text-[#727272] sm:text-sm sm:leading-6">
                {{ slide.subtitle }}
              </p>
              <NuxtLink
                to="/shop"
                class="inline-flex items-center rounded-md bg-[#46A358] px-5 py-2.5 text-xs font-bold uppercase text-white transition-colors hover:bg-[#3d8f4d] sm:px-7 sm:py-3 sm:text-sm"
              >
                Shop now
              </NuxtLink>
            </div>

            <!-- Image -->
            <div class="relative order-1 flex items-end justify-center lg:order-2">
              <img
                :src="slide.mainImage"
                :alt="slide.mainImageAlt"
                class="h-auto max-h-[180px] w-full max-w-[280px] object-contain sm:max-h-[280px] sm:max-w-[380px] lg:max-h-[360px] lg:max-w-[480px]"
                width="430"
                height="360"
              />
              <img
                :src="slide.smallImage"
                :alt="slide.smallImageAlt"
                class="absolute bottom-2 left-4 h-auto w-[60px] object-contain sm:w-[90px] lg:left-3 lg:w-[110px]"
                width="110"
                height="110"
              />
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/pagination'

const slides = [
  {
    id: 1,
    titleTop: "Let's Make a",
    titleBottom: 'Better ',
    highlight: 'Planet',
    subtitle:
      'We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!',
    mainImage: '/images/watering_garden.svg',
    mainImageAlt: 'Large potted plant',
    smallImage: '/images/photo.svg',
    smallImageAlt: 'Small potted plant'
  },
  {
    id: 2,
    titleTop: 'Bring Nature',
    titleBottom: 'Into Your ',
    highlight: 'Home',
    subtitle:
      'Discover beautiful indoor plants that improve air quality and transform your space into a calm and cozy green corner.',
    mainImage: '/images/plant_renovation.svg',
    mainImageAlt: 'Indoor plant arrangement',
    smallImage: '/images/photo.svg',
    smallImageAlt: 'Small potted plant'
  },
  {
    id: 3,
    titleTop: 'Fresh Plants',
    titleBottom: 'For Every ',
    highlight: 'Style',
    subtitle:
      'From minimal to tropical, find hand-picked plants and accessories that match your room and lifestyle with easy care.',
    mainImage: '/images/garden_car.svg',
    mainImageAlt: 'Garden plants collection',
    smallImage: '/images/photo.svg',
    smallImageAlt: 'Small potted plant'
  }
]
</script>

<style scoped>
:deep(.landing-swiper .swiper-pagination) {
  bottom: 14px !important;
}

:deep(.landing-swiper .swiper-pagination-bullet) {
  width: 9px;
  height: 9px;
  background: #46a358;
  opacity: 0.3;
}

:deep(.landing-swiper .swiper-pagination-bullet-active) {
  opacity: 1;
}
</style>
