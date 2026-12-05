# @static-bloom/starlight

Starlight 0.42 plugin that themes every Starlight surface with Static Bloom: page chrome, search,
sidebar, table of contents, content typography, asides, badges, cards, tabs, steps, file trees,
pagination, hero, banner and Expressive Code blocks. It adds a flavor selector (Auto, Dusk,
Midnight, Blackout, Daybreak) and code themes generated from the palette. Fonts are bundled
locally; nothing loads from a CDN.

## Install

The package is private, on Pkgly: map the `@static-bloom` scope in your project's `.npmrc` before you install, with a Pkgly token that can read the `static-bloom-npm` repository in `PKGLY_NPM_TOKEN`:

```ini
@static-bloom:registry=https://pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/
//pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/:_authToken=${PKGLY_NPM_TOKEN}
```

```sh
pnpm add @static-bloom/starlight
```

Peer dependencies: `astro` 7 and `@astrojs/starlight` 0.42.

## Usage

```js
// astro.config.mjs
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import staticBloomStarlight from '@static-bloom/starlight'

export default defineConfig({
  integrations: [
    starlight({
      title: 'My docs',
      plugins: [staticBloomStarlight({ flavors: { dark: 'midnight' }, accent: 'plasma' })],
      customCss: ['./src/styles/custom.css'],
    }),
  ],
})
```

During `config:setup` the plugin:

- prepends `@static-bloom/starlight/styles.css` to `customCss`, so your stylesheets load after it
  and win;
- overrides the `ThemeProvider` component and, with `flavorSelect`, the `ThemeSelect` component,
  keeping every other component override you configured;
- sets Expressive Code `themes` and `styleOverrides` (see below);
- registers a Vite virtual module that hands the configured flavor runtime to the ThemeProvider.

If you already override `ThemeProvider` or `ThemeSelect`, your component is kept and the plugin
logs a warning. Static Bloom's ThemeSelect needs Static Bloom's ThemeProvider.

## Options

Invalid values and unknown keys throw `StaticBloomStarlightOptionsError` when the plugin is
created.

| Option           | Values                                                                                                                | Default    |
| ---------------- | --------------------------------------------------------------------------------------------------------------------- | ---------- |
| `flavors.dark`   | `dusk`, `midnight`, `blackout`                                                                                        | `midnight` |
| `flavors.light`  | `daybreak`                                                                                                            | `daybreak` |
| `accent`         | `plasma`, `laser`, `ember`, `sodium`, `halogen`, `acid`, `coolant`, `frost`, `ion`, `ultraviolet`, `orchid`, `chrome` | `plasma`   |
| `flavorSelect`   | `true`, `false`                                                                                                       | `true`     |
| `expressiveCode` | `true`, `false`                                                                                                       | `true`     |

`flavors.dark` is the flavor Auto uses when the system prefers dark, and the flavor Starlight's
"Dark" choice maps to. `accent` re-points the primary color (links, active states, focus rings).

## Flavor runtime and selector

The ThemeProvider override inlines a script in `<head>` that runs before first paint. It reads the
stored preference (`localStorage["static-bloom:flavor"]`: `auto`, `dusk`, `midnight`,
`blackout` or `daybreak`), resolves Auto through `prefers-color-scheme`, and sets `data-flavor`,
`data-theme` (`dark` or `light`, which Starlight and Expressive Code read), `data-accent` and
`color-scheme` on `<html>`. It also keeps a `<meta name="theme-color">` on the active flavor's
base color. This is the same runtime as `@static-bloom/astro`, so the preference is shared with
Astro pages and Vue's `useFlavor`:

```js
window.staticBloom.setFlavor('blackout')
document.addEventListener('static-bloom:flavor-change', ({ detail }) => {
  console.log(detail.flavor, detail.resolved, detail.theme)
})
```

The ThemeSelect override renders Starlight's own select with Auto and the four flavors, labelled
through Starlight's UI strings (`themeSelect.accessibleLabel`, `themeSelect.auto`). The header and
mobile-menu instances stay in sync. It uses a native `<select>`, which suits websites; in-game
OPEN//77 interfaces use the Vue `SbFlavorSelect` instead.

`window.StarlightThemeProvider.updatePickers()` stays available for Starlight-compatible code.
With `flavorSelect: false`, Starlight's dark/light/auto select keeps working: its choices map to
`flavors.dark`, `flavors.light` and Auto. The plugin mirrors the preference into Starlight's
`starlight-theme` key, and a visitor's earlier Starlight dark/light choice is adopted once when no
flavor has been stored yet.

## Expressive Code

Unless you pass `expressiveCode: false` (to the plugin or to Starlight), the plugin configures:

- `themes: [dark, light]`: VS Code theme objects generated from `@static-bloom/palette`
  `syntaxRoles` (keywords ultraviolet, strings acid, functions ion, comments italic overlay2, and so
  on). The dark theme uses the accents shared by all dark flavors with `flavors.dark` neutrals; the
  light theme uses Daybreak.
- `styleOverrides` pointing code backgrounds, borders, frames, title bars, copy buttons and text
  markers at CSS variables (`var(--sb-canvas-sunken)`, `var(--sb-line)`, `var(--sb-panel)`,
  `var(--sb-font-mono)`, `var(--sb-radius-lg)`), so code blocks follow the active flavor and
  accent at runtime.
- `minSyntaxHighlightingColorContrast: 4.5`: the palette is gated at WCAG AA on its code
  background, so token colors render exactly as designed; Expressive Code still lifts any color
  below 4.5:1.

Everything stays JSON-serializable, as Starlight requires. Your own Expressive Code options win:
user `themes` replace the generated ones, and user `styleOverrides` are merged over the plugin's
(per group for `frames` and `textMarkers`). The themes are also exported for other
Expressive Code or Shiki setups:

```js
import {
  staticBloomDark,
  staticBloomLight,
  createExpressiveCodeTheme,
} from '@static-bloom/starlight'

const blackoutTheme = createExpressiveCodeTheme('blackout')
```

## Tailwind in Starlight

`@astrojs/starlight-tailwind` is optional. To use Static Bloom's Tailwind theme and the Vue
components on a Starlight site, add a global stylesheet to `customCss` (after the plugin's):

```css
/* src/styles/global.css */
@layer base, starlight, theme, components, utilities;
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/utilities.css' layer(utilities);
@import '@static-bloom/tailwind';
@import '@static-bloom/vue/tailwind.css';

@layer base {
  *,
  ::before,
  ::after {
    border: 0 solid;
  }
}
```

Tailwind's preflight is left out on purpose: Starlight ships its own reset.

## Customizing

`styles.css` declares the page's layer order:
`base < starlight (base, reset, core, content, components, utils, static-bloom) < theme < components < utilities`.

- Starlight variables (`--sl-color-*`, `--sl-shadow-*`, `--sl-font`, `--sl-font-mono`) are mapped
  to Static Bloom tokens in unlayered CSS. Override them in your own unlayered CSS, which loads
  later and wins.
- Component restyles live in `@layer starlight.static-bloom`. Any unlayered rule, or a rule in a
  later layer such as Tailwind's `utilities`, overrides them.
- Change colors at the token level (`--sb-primary`, `--sb-canvas`, and so on) to restyle Starlight
  and Static Bloom components together. A nested `data-flavor` or `data-accent` attribute scopes a
  region to another flavor or accent.
- Printing uses the Daybreak palette, matching Starlight's light print stylesheet.
- Decorative effects respect `prefers-reduced-motion`; the background grain is static and is
  removed in print and forced-colors mode.

## API

The package root exports the default plugin (also named `staticBloomStarlight`),
`normalizeStarlightOptions`, `StaticBloomStarlightOptionsError`, `createConfigUpdate`,
`createExpressiveCodeOptions`, `mergeStyleOverrides`, `expressiveCodeStyleOverrides`,
`MIN_SYNTAX_CONTRAST`, `createExpressiveCodeTheme`, `staticBloomDark`, `staticBloomLight`,
`TOKEN_SCOPES`, `buildThemeProviderScript`, `createThemeRuntime`, `createRuntimeIntegration`,
`RUNTIME_MODULE_ID`, `STARLIGHT_THEME_STORAGE_KEY`, the component and stylesheet specifiers
(`STYLES_ENTRY`, `THEME_PROVIDER_COMPONENT`, `THEME_SELECT_COMPONENT`, `PACKAGE_NAME`), and the
types `StaticBloomStarlightOptions`, `StaticBloomStarlightConfig`,
`StaticBloomExpressiveCodeTheme`, `ExpressiveCodeTokenColor`, `TokenRoleName`,
`StarlightConfigUpdate`, `StarlightThemeRuntime`, `StarlightThemeBridgeConfig`, `AccentName`,
`DarkFlavorName` and `FlavorName`.

Other entry points: `@static-bloom/starlight/styles.css` and
`@static-bloom/starlight/components/{ThemeProvider,ThemeSelect}.astro`.

## Verification

```sh
pnpm --filter @static-bloom/starlight build
pnpm --filter @static-bloom/starlight test
pnpm --filter @static-bloom/starlight typecheck
pnpm build:docs
```

The docs app renders `/starlight/kitchen-sink/`, a page that exercises every Starlight component
with this theme.

## For AI agents

This package ships Markdown docs for its exact version in `dist/docs/`, so coding agents can read the API instead of guessing it. Run `npx @static-bloom/cli agents-md` in your project to index them in `AGENTS.md`; the CLI comes from Pkgly too, through the same scope mapping. [AI tools](https://static-bloom.dissidence.ovh/getting-started/ai/) also covers the agent skill, the MCP server and llms.txt.
