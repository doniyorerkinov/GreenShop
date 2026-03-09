// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],

  // SSR enabled for proper search-engine indexing and social-card previews.
  // All hydration issues from earlier development have been resolved.
  ssr: true,

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: { lang: 'en' },

      // %s is replaced per-page; fallback when no page title is set
      titleTemplate: '%s | GreenShop',
      title: 'GreenShop',

      meta: [
        { name: 'theme-color', content: '#46A358' },
        { name: 'format-detection', content: 'telephone=no' },
        // Fallback OG / Twitter tags (overridden per page)
        { property: 'og:site_name', content: 'GreenShop' },
        { property: 'og:locale', content: 'en_US' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@greenshop' }
      ],

      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/images/logo.svg' },
        // Preload the LCP image so the browser discovers it before JS runs
        { rel: 'preload', as: 'image', href: '/images/watering_garden.svg', fetchpriority: 'high' }
      ]
    }
  }
})
