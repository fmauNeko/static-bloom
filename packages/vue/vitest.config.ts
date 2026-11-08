import { configDefaults, defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

const cacheDir = process.env['SB_VITE_CACHE_DIR']

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  ...(cacheDir ? { cacheDir: resolve(cacheDir) } : {}),
  resolve: { dedupe: ['vue'] },
  optimizeDeps: {
    include: [
      'vue',
      'reka-ui',
      'vitest-browser-vue',
      '@lucide/vue',
      'axe-core',
      'tailwind-merge',
      'tailwind-variants/config',
    ],
  },
  test: {
    api: { port: 0, strictPort: false },
    projects: [
      {
        test: {
          name: 'browser',
          include: ['test/**/*.test.ts'],
          exclude: [...configDefaults.exclude, 'test/ssr/**'],
          setupFiles: ['test/setup.ts'],
          browser: {
            enabled: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
            headless: true,
          },
        },
      },
      {
        test: {
          name: 'ssr',
          include: ['test/ssr/**/*.test.ts'],
          environment: 'node',
        },
      },
    ],
  },
})
