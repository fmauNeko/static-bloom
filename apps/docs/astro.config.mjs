import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import vue from '@astrojs/vue'
import tailwindcss from '@tailwindcss/vite'
import staticBloomStarlight from '@static-bloom/starlight'

export default defineConfig({
  integrations: [
    starlight({
      title: 'Static Bloom',
      plugins: [staticBloomStarlight()],
      customCss: ['./src/styles/global.css'],
    }),
    vue(),
  ],
  vite: { plugins: [tailwindcss()] },
})
