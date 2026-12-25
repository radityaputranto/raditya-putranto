import { projectsData } from './data/projects'

// Supabase is optional for a fresh local checkout.
const supabaseUrl = process.env.SUPABASE_URL?.trim() || ''
const supabaseKey = process.env.SUPABASE_KEY?.trim() || ''
let supabaseEnabled = false
try {
  const url = new URL(supabaseUrl)
  supabaseEnabled = ['http:', 'https:'].includes(url.protocol)
    && !!supabaseKey && supabaseKey !== 'your-anon-key-here'
} catch {
  // Missing URLs and example placeholders are not usable credentials.
}
if (!supabaseEnabled) {
  console.warn('[supabase] Disabled: set a valid SUPABASE_URL and SUPABASE_KEY in .env to enable database features.')
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  experimental: { payloadExtraction: false },

  modules: [
    '@nuxtjs/tailwindcss',
    ...(supabaseEnabled ? ['@nuxtjs/supabase'] : []),
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxt/icon',
  ],

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: { name: 'layout', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'id' },
      // Paint the page shell before external styles or JavaScript arrive.
      style: [{
        key: 'initial-paint',
        innerHTML: 'html,body{margin:0;background:#f7f9fb;color:#191c1e;font-family:Arial,sans-serif}#__nuxt{min-height:100vh}',
      }],
      title: 'Raditya Putranto — Frontend Developer & Photographer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Portfolio website of Raditya Putranto — Frontend Developer & Photographer based in Indonesia.',
        },
        { name: 'author', content: 'Raditya Putranto' },
        { property: 'og:title', content: 'Raditya Putranto — Frontend Developer & Photographer' },
        { property: 'og:description', content: 'Portfolio website of Raditya Putranto.' },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },

  // Serve public portfolio pages as ready-made HTML from the CDN.
  // Database-backed pages and API routes retain their server behavior.
  nitro: {
    prerender: {
      crawlLinks: false,
      routes: ['/', '/about', '/projects', '/contact', ...projectsData.map(project => `/projects/${project.slug}`)],
    },
  },

  css: ['~/assets/css/main.css'],

  tailwindcss: {
    cssPath: false,
  },

  supabase: {
    url: supabaseUrl,
    key: supabaseKey,
    redirect: false,
  },

  fonts: {
    families: [
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [400, 500, 600, 700, 800] },
      { name: 'Inter', provider: 'google', weights: [400, 500, 600, 700] },
    ],
  },

  icon: {
    // Bundle only icons referenced in source; no API roundtrip for initial icons.
    clientBundle: { scan: true },
  },

  image: {
    quality: 80,
    format: ['webp', 'avif'],
  },

  runtimeConfig: {
    googleServiceAccountEmail: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || '',
    googlePrivateKey: process.env.GOOGLE_PRIVATE_KEY || '',
    googleSpreadsheetId: process.env.GOOGLE_SPREADSHEET_ID || '',
    public: {
      supabaseUrl: process.env.SUPABASE_URL || '',
      supabaseKey: process.env.SUPABASE_KEY || '',
    },
  },
})
