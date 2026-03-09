// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  // Disable SSR so the app renders on client only — avoids hydration mismatch and white screen.
  // Set to true again when you need SEO or faster first paint.
  ssr: false
})
