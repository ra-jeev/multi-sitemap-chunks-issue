// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/sitemap'],
  site: {
    name: 'Test Site',
    url: 'localhost:3000',
  },
  sitemap: {
    sitemapsPathPrefix: "/",
    sitemaps: {
      pages: {
        includeAppSources: true,
      },
      dynamic: {
        sources: ['/api/urls'],
        chunks: 10
      }
    }
  }
})