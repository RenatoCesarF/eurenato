// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  vite: {
    server: {
      allowedHosts: ['01b6-2804-3300-e1f6-af00-b99f-b8bb-316b-17ab.ngrok-free.app'],
    },
  },
  experimental: {
    viewTransition: true,
  },
  modules: [
    'nuxt-content-assets',
    '@nuxt/content',
    '@nuxt/image',
  ],
  nitro: {
    prerender: {
      routes: ['/rss.xml'],
    },
  },
  // content: {
  //   build: {
  //     transformers: [
  //       '~~/transformers/website-metadata'
  //     ]
  //   }
  // },
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
  css: ['~/assets/global.css', '~/assets/view-transition.css'],
  app: {
    pageTransition: false,
    layoutTransition: false,
    head: {
      htmlAttrs: {
        lang: 'pt-BR',
      },
      title: 'Eu, Renato',
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1.0',
        },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico' },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/apple-touch-icon.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          href: '/favicon-32x32.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '16x16',
          href: '/favicon-16x16.png',
        },
        {
          rel: 'manifest',
          href: '/site.webmanifest',
        },
      ],
    },
  },
})
