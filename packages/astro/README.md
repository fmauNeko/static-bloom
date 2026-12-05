# @static-bloom/astro

Astro 7 integration and framework-free components for Static Bloom websites.
Fonts, colors, and styles are bundled locally; no CDN is used.

## Install

The Static Bloom packages are private, on Pkgly: map the `@static-bloom` scope in your project's `.npmrc` before you install, with a Pkgly token that can read the `static-bloom-npm` repository in `PKGLY_NPM_TOKEN`:

```ini
@static-bloom:registry=https://pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/
//pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/:_authToken=${PKGLY_NPM_TOKEN}
```

```sh
pnpm add @static-bloom/astro @static-bloom/css
```

## Integration

```js
// astro.config.mjs
import { defineConfig } from 'astro/config'
import staticBloom from '@static-bloom/astro'

export default defineConfig({
  integrations: [staticBloom({ flavors: { dark: 'midnight' }, accent: 'plasma' })],
})
```

The integration inserts a synchronous, self-contained head script into every page
before hydration, and imports the chosen stylesheet through Astro's `page-ssr`
stage. Invalid values and unknown option names throw `StaticBloomOptionsError`
with the affected option and its allowed values.

| Option          | Values                                                                                                                | Default    |
| --------------- | --------------------------------------------------------------------------------------------------------------------- | ---------- |
| `flavors.dark`  | `dusk`, `midnight`, `blackout`                                                                                        | `midnight` |
| `flavors.light` | `daybreak`                                                                                                            | `daybreak` |
| `defaultFlavor` | `auto`, `dusk`, `midnight`, `blackout`, `daybreak`                                                                    | `auto`     |
| `accent`        | `plasma`, `laser`, `ember`, `sodium`, `halogen`, `acid`, `coolant`, `frost`, `ion`, `ultraviolet`, `orchid`, `chrome` | `plasma`   |
| `styles`        | `full`, `tokens`, `false`                                                                                             | `full`     |

`full` imports `@static-bloom/css`. `tokens` imports both
`@static-bloom/css/tokens.css` and `@static-bloom/css/fonts.css`, leaving element
and component styling to your app. `false` imports no CSS.

## Layout

```astro
---
import Layout from '@static-bloom/astro/components/Layout.astro'
import FlavorSelect from '@static-bloom/astro/components/FlavorSelect.astro'
---
<Layout title="Settings" description="Choose your appearance." lang="en" class="settings">
  <link slot="head" rel="icon" href="/favicon.svg" />
  <main class="sb-container sb-stack">
    <h1>Settings</h1>
    <FlavorSelect label="Color flavor" />
  </main>
</Layout>
```

Layout renders a complete document for non-Starlight routes. It accepts `title`
(fallback: `Static Bloom` for existing callers), `description`, `lang` (default:
`en`), `flavor`, `accent`, and `class` (on body). The default slot contains the
page; the `head` slot contains extra metadata. It applies token-based page
background, foreground, font, and line height, without imposing a content grid
or adding landmarks around the caller's content.

Without a `flavor` prop, server HTML leaves the flavor unset so the palette's
system-preference CSS works without JavaScript; theme-color metadata uses dark
and light media queries. A `flavor` prop supplies the initial server attributes
and palette base color. The runtime subsequently owns the root attributes and
updates theme-color metadata to the resolved preference. For an intentional
initial preference, configure `defaultFlavor` on the integration too; a saved
user choice always takes priority. Layout's `accent` prop is likewise an initial
attribute; configure the integration's `accent` to retain it at runtime.

**Script ownership:** Layout never renders FlavorScript. With the integration,
do not add FlavorScript. Without the integration, explicitly put FlavorScript
in Layout's head slot. Layout alone therefore emits no inline flavor runtime.
Styles are also owned by the integration or your own imports.

The CSS package currently exports `fonts.css` but does not export its individual
`dist/fonts/*.woff2` files. Layout deliberately skips font preloads rather than
depending on private package paths. Importing the full CSS or `fonts.css` loads
the three locally bundled variable families: Oxanium, Geist, and JetBrains Mono.

## FlavorScript without the integration

```astro
---
import '@static-bloom/css'
import Layout from '@static-bloom/astro/components/Layout.astro'
import FlavorScript from '@static-bloom/astro/components/FlavorScript.astro'
---
<Layout title="Standalone page">
  <FlavorScript slot="head" flavors={{ dark: 'dusk' }} accent="ion" />
  <main><h1>Standalone page</h1></main>
</Layout>
```

FlavorScript accepts the same options as the integration and emits an `is:inline`
script. Its `styles` prop is validated but does not import styles: standalone
consumers must import CSS themselves. Include it once, before paint, in the head.

## FlavorSelect

FlavorSelect renders `<sb-flavor-select>` with a styled native select containing
Auto, Dusk, Midnight, Blackout, and Daybreak. `label` defaults to `Color flavor`
and is rendered as a visible wrapping label; `class` applies to the custom
element. Multiple selectors stay synchronized through the document change event.
Listeners are removed when an element disconnects. The control stays disabled
until a runtime is available, including when JavaScript is disabled.

This native control is **for websites only**. In-game OPEN//77 CEF interfaces
must use Vue's `SbFlavorSelect`, whose popup is rendered in the DOM.

## Shared runtime API

The package root exports:

- Default `staticBloom(options?): AstroIntegration`.
- `buildFlavorScript(config?): string`: validated, ES2020 inline IIFE, suitable
  for Starlight's ThemeProvider override.
- `resolveFlavor(stored, prefersLight, config?): FlavorName`: pure resolution;
  invalid or missing storage uses `defaultFlavor`.
- `flavorRuntime(config: FlavorRuntimeConfig)`: self-contained browser entry.
- `normalizeOptions`, `isFlavorPreference`, and `StaticBloomOptionsError`.
- `FLAVOR_STORAGE_KEY`, `FLAVOR_CHANGE_EVENT`, `FLAVOR_IDS`, `flavorIds`,
  and `darkFlavorIds` (IDs derived from built palette metadata).
- Types `StaticBloomOptions`, `FlavorConfig`, `FlavorRuntimeConfig`,
  `FlavorPreference`, `FlavorController`, `FlavorChangeDetail`, `FlavorName`,
  `DarkFlavorName`, and `AccentName`.

The runtime uses localStorage key `static-bloom:flavor`, with values
`auto|dusk|midnight|blackout|daybreak`, matching Vue's `useFlavor`. Auto resolves
`prefers-color-scheme: light` to the configured light flavor and otherwise to
the configured dark flavor. It sets `data-flavor`, `data-theme`, `data-accent`,
and `html.style.colorScheme`. Blocked storage still permits an in-memory choice.
Only Auto follows subsequent system changes.

```js
window.staticBloom.getFlavor() // selected preference, including 'auto'
window.staticBloom.resolve() // resolved concrete flavor
window.staticBloom.setFlavor('dusk') // persists and applies
window.staticBloom.setFlavor('auto')

document.addEventListener('static-bloom:flavor-change', ({ detail }) => {
  console.log(detail.flavor, detail.resolved, detail.theme)
})
```

The change event fires on initialization, DOM readiness (to update metadata
parsed after the script), explicit changes, and system changes while Auto is
selected. Event detail is `{ flavor, resolved, theme }`. Invalid programmatic
choices throw before changing the preference.

## Tailwind

Configure Tailwind v4 through its Astro/Vite integration, then use this global
CSS (the contract's three-line setup):

```css
@import 'tailwindcss';
@import '@static-bloom/tailwind';
@import '@static-bloom/vue/tailwind.css';
```

Use `styles: 'tokens'` if Tailwind owns your base and component styling, or
`styles: false` if your global CSS already imports tokens and fonts. Native
FlavorSelect uses `sb-label` and `sb-select`, so import
`@static-bloom/css/components.css` when not using full CSS. Starlight sites have
their own layer ordering; use `@static-bloom/starlight` for their document shell.

## Vue islands

Configure `@astrojs/vue` alongside Static Bloom and import components from
`@static-bloom/vue`. Render static content through SSR; add `client:visible` or
`client:load` only to islands that need interaction. Use `SbProvider` for the
Vue component context. The head runtime applies theme attributes before island
hydration; both packages use the same persisted flavor values.

## Verification

```sh
pnpm --filter @static-bloom/astro build
pnpm --filter @static-bloom/astro test
pnpm --filter @static-bloom/astro typecheck
pnpm build:docs
```

The docs app (`apps/docs`) is the end-to-end surface: it renders Layout and
the flavor runtime in a real Astro build.

## For AI agents

This package ships Markdown docs for its exact version in `dist/docs/`, so coding agents can read the API instead of guessing it. Run `npx @static-bloom/cli agents-md` in your project to index them in `AGENTS.md`; the CLI comes from Pkgly too, through the same scope mapping. [AI tools](https://static-bloom.dissidence.ovh/getting-started/ai/) also covers the agent skill, the MCP server and llms.txt.
