# Static Bloom

A neon design system for [OPEN//77](https://open2077.net) servers: one palette, four flavors, and matching implementations for plain CSS, Tailwind CSS v4, Vue 3, Astro and Starlight. It is built for two surfaces at once: websites, and the in-game WebUI pages that OPEN//77 renders in its embedded Chromium over the game.

The visual identity is refined neon: soft radii, one-pixel "tube" hairlines, bloom glow, static grain and HUD corner brackets. It is deliberately not the red and yellow chamfered look of the base game; the palette's gate script keeps every dark accent measurably away from Cyberpunk 2077's UI colors.

## Flavors

| Flavor             | Mood                    | Base      | Text      | Primary (plasma) |
| ------------------ | ----------------------- | --------- | --------- | ---------------- |
| Dusk               | Plum ink, softest dark  | `#2f2235` | `#f1edf3` | `#fd65b2`        |
| Midnight (default) | Saturated midnight blue | `#111629` | `#ebedf2` | `#fd65b2`        |
| Blackout           | Near-black, for HUDs    | `#060910` | `#eef0f4` | `#fd65b2`        |
| Daybreak           | Pale dawn, light flavor | `#f9f5fa` | `#2a1d2d` | `#c20072`        |

Every flavor has 24 colors: 12 neutrals (`crust` to `text`) and 12 named accents (plasma, laser, ember, sodium, halogen, acid, coolant, frost, ion, ultraviolet, orchid, chrome). Select a flavor with `data-flavor` on any element, and swap the primary accent with `data-accent`.

## Packages

| Package                                         | What it gives you                                                                                         |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`@static-bloom/palette`](packages/palette)     | The colors as JS/TS, JSON and CSS variables, semantic and syntax role maps, and the contrast gate         |
| [`@static-bloom/css`](packages/css)             | Tokens, locally bundled fonts, a base layer, typography and framework-free `sb-*` component classes       |
| [`@static-bloom/tailwind`](packages/tailwind)   | A CSS-first Tailwind v4 theme: semantic colors, flavor variants, glow/grain/bracket utilities, `cn()`     |
| [`@static-bloom/vue`](packages/vue)             | 400+ `Sb*` Vue components on Reka UI, styled with the Tailwind theme, safe for in-game pages              |
| [`@static-bloom/astro`](packages/astro)         | An Astro integration with a flash-free flavor runtime, a layout and a flavor select                       |
| [`@static-bloom/starlight`](packages/starlight) | A Starlight plugin that themes every surface, adds a four-flavor select and palette-generated code themes |

| App                                  | What it is                                                                                     |
| ------------------------------------ | ---------------------------------------------------------------------------------------------- |
| [`apps/docs`](apps/docs)             | The documentation site (Starlight, themed with the plugin) and a NIGHT//SHIFT RP showcase page |
| [`apps/playground`](apps/playground) | An in-game UI built with the Vue package, plus an OPEN//77 resource template                   |

## Quick start

Pick the surface you are building. Each package README has the full setup.

**Plain HTML and CSS**

```css
@import '@static-bloom/css';
```

```html
<html data-flavor="midnight" data-theme="dark">
  <button class="sb-btn sb-btn-solid sb-btn-primary">Deploy</button>
</html>
```

**Tailwind CSS v4** (with `@tailwindcss/vite` or the Tailwind CLI)

```css
@import 'tailwindcss';
@import '@static-bloom/tailwind';
@import '@static-bloom/vue/tailwind.css'; /* only when you use the Vue components */
```

**Vue 3**

```vue
<script setup lang="ts">
import { SbButton, SbFlavorSelect, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbFlavorSelect />
    <SbButton intent="primary">Accept job</SbButton>
  </SbProvider>
</template>
```

**Astro and Starlight**

```js
// astro.config.mjs (a plain Astro site)
import { defineConfig } from 'astro/config'
import staticBloom from '@static-bloom/astro'

export default defineConfig({ integrations: [staticBloom()] })
```

```js
// astro.config.mjs (a Starlight site)
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import staticBloomStarlight from '@static-bloom/starlight'

export default defineConfig({
  integrations: [starlight({ title: 'Docs', plugins: [staticBloomStarlight()] })],
})
```

**OPEN//77 in-game pages**: build with Vite and `base: './'`, start in the Blackout flavor on a transparent document, and use the Vue components for anything that pops up (native `<select>`, date, time and color pickers do not render in the in-game browser). [`apps/playground`](apps/playground) is a complete example with a resource template.

## Development

Requirements: Node.js 22.12 or newer and pnpm 10 (pinned in `packageManager`).

```sh
pnpm install
pnpm build          # build every package (palette -> css -> tailwind -> vue, astro, starlight)
pnpm test           # Vitest in every package; Vue tests run in headless Chromium
pnpm typecheck
pnpm check:contrast # the palette contrast and identity gate
```

| Script                                     | Purpose                                                |
| ------------------------------------------ | ------------------------------------------------------ |
| `pnpm dev:docs`                            | Docs site with live reload                             |
| `pnpm dev:playground`                      | The in-game playground with live reload                |
| `pnpm dev:vue`                             | The Vue component showcase (`packages/vue/dev`)        |
| `pnpm build:docs`, `pnpm build:playground` | Production builds of the apps (run `pnpm build` first) |
| `pnpm build:css`, `pnpm build:vue`         | Rebuild a single package                               |
| `pnpm format`, `pnpm format:check`         | Prettier                                               |

The `build:*` scripts take a lock in `.locks/`, so several builds started at the same time write their output one after another. Vue browser tests need Playwright's Chromium once: `pnpm --filter @static-bloom/vue exec playwright install chromium`. Set `SITE_URL` when building the docs for deployment to get a sitemap and canonical URLs.

```text
packages/
  palette/    colors, roles, contrast gate
  css/        tokens, fonts, base, typography, components, demo pages
  tailwind/   Tailwind v4 theme and merge config
  vue/        Vue components, tests and dev showcase
  astro/      Astro integration and components
  starlight/  Starlight plugin
apps/
  docs/       documentation site
  playground/ in-game UI example and OPEN//77 resource template
```

## License

MIT. Static Bloom is an independent project, not affiliated with CD PROJEKT RED or the OPEN//77 team. Cyberpunk 2077 is a trademark of CD PROJEKT RED.
