import { existsSync } from 'node:fs'
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import vue from '@astrojs/vue'
import tailwindcss from '@tailwindcss/vite'
import staticBloomStarlight from '@static-bloom/starlight'

// A theme that has an upgrade guide lists it under Start here.
const upgrading = existsSync(
  new URL('./src/content/docs/getting-started/upgrading.mdx', import.meta.url),
)
  ? [{ label: 'Upgrading', slug: 'getting-started/upgrading' }]
  : []

export default defineConfig({
  // The public URL, for the sitemap and canonical links; SITE_URL builds the docs for another host.
  site: process.env.SITE_URL || 'https://static-bloom.dissidence.ovh',
  integrations: [
    starlight({
      title: 'Static Bloom',
      description:
        'A neon design system' +
        // theme:static-bloom
        ' for OPEN//77 servers' +
        // /theme
        ': palette, CSS components, Tailwind theme, Vue components, and Astro and Starlight themes.',
      logo: { dark: './src/assets/logo.svg', light: './src/assets/logo-light.svg' },
      favicon: '/favicon.svg',
      // src/content/docs/404.md is the 404 page. The docs route renders it to 404.html; Starlight's
      // own 404 route would render the same entry a second time and trigger a route conflict.
      disable404Route: true,
      plugins: [staticBloomStarlight()],
      customCss: ['./src/styles/global.css'],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'Introduction', slug: 'getting-started/introduction' },
            { label: 'Installation', slug: 'getting-started/installation' },
            { label: 'AI tools', slug: 'getting-started/ai' },
            { label: 'MCP server', slug: 'getting-started/mcp' },
            ...upgrading,
          ],
        },
        {
          label: 'Foundations',
          items: [
            { label: 'Flavors & theming', slug: 'foundations/flavors' },
            { label: 'Palette', slug: 'foundations/palette' },
            { label: 'Color roles', slug: 'foundations/color-roles' },
            { label: 'Typography', slug: 'foundations/typography' },
            { label: 'Spacing & elevation', slug: 'foundations/spacing-elevation' },
            { label: 'Effects & motion', slug: 'foundations/effects-motion' },
            { label: 'Accessibility', slug: 'foundations/accessibility' },
            { label: 'Icons', slug: 'foundations/icons' },
          ],
        },
        { label: 'CSS components', items: [{ autogenerate: { directory: 'css-components' } }] },
        {
          label: 'Tailwind',
          items: [
            { label: 'Setup', slug: 'tailwind/setup' },
            { label: 'Theme reference', slug: 'tailwind/theme-reference' },
            { label: 'Utilities & variants', slug: 'tailwind/utilities' },
            { label: 'Class merging', slug: 'tailwind/merging' },
          ],
        },
        { label: 'Vue', items: [{ autogenerate: { directory: 'vue' } }] },
        {
          label: 'Astro',
          items: [
            { label: 'Integration', slug: 'astro/integration' },
            { label: 'Components', slug: 'astro/components' },
            { label: 'Vue islands', slug: 'astro/vue-islands' },
          ],
        },
        {
          label: 'Starlight',
          items: [
            { label: 'Setup', slug: 'starlight/setup' },
            { label: 'Kitchen sink', slug: 'starlight/kitchen-sink' },
          ],
        },
        // theme:static-bloom
        {
          label: 'OPEN//77 in-game',
          items: [
            { label: 'In-game UIs', slug: 'open77/in-game' },
            { label: 'HUD patterns', slug: 'open77/hud-patterns' },
            { label: 'Resource template', slug: 'open77/resource-template' },
          ],
        },
        // /theme
      ],
    }),
    vue(),
  ],
  vite: { plugins: [tailwindcss()] },
})
