import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// Bundled WebUI pages are served from an isolated virtual origin: every asset URL must be relative.
export default defineConfig({
  base: './',
  build: { outDir: 'dist' },
  plugins: [vue(), tailwindcss()],
})
