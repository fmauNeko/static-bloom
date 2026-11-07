import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// Parallel dev servers can isolate their dependency-optimization cache with SB_VITE_CACHE_DIR.
const cacheDir = process.env['SB_VITE_CACHE_DIR']

export default defineConfig({
  root: 'dev',
  ...(cacheDir ? { cacheDir: resolve(cacheDir) } : {}),
  plugins: [vue(), tailwindcss()],
})
