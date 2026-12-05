# @static-bloom/css

Static Bloom for plain HTML: design tokens, locally bundled fonts, a base layer, typography and framework-free `sb-*` component classes. No JavaScript and no build step are required. The Vue package (`@static-bloom/vue`) follows the same visual spec, so a page can mix both.

The package is private, on Pkgly: map the `@static-bloom` scope in your project's `.npmrc` before you install, with a Pkgly token that can read the `static-bloom-npm` repository in `PKGLY_NPM_TOKEN`:

```ini
@static-bloom:registry=https://pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/
//pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/:_authToken=${PKGLY_NPM_TOKEN}
```

```sh
pnpm add @static-bloom/css
```

## Entry points

| Import                             | Contents                                                                      |
| ---------------------------------- | ----------------------------------------------------------------------------- |
| `@static-bloom/css`                | Everything below, with the layer order declared first                         |
| `@static-bloom/css/tokens.css`     | Palette variables for the four flavors, semantic tokens and design scales     |
| `@static-bloom/css/fonts.css`      | `@font-face` rules for Oxanium, Geist and JetBrains Mono (variable fonts)     |
| `@static-bloom/css/base.css`       | Reset, element defaults, focus rings, motion keyframes and typography classes |
| `@static-bloom/css/components.css` | The `sb-*` component classes                                                  |
| `@static-bloom/css/utilities.css`  | Effect helpers (`sb-glow`, `sb-static`, `sb-brackets`, …)                     |
| `@static-bloom/css/src/*`          | The unbundled sources                                                         |

```css
/* Everything */
@import '@static-bloom/css';

/* Or pick entries; declare the layer order first */
@layer theme, base, components, utilities;
@import '@static-bloom/css/tokens.css';
@import '@static-bloom/css/fonts.css';
@import '@static-bloom/css/components.css';
```

The bundle uses the cascade layers `theme, base, components, utilities`, the same names Tailwind CSS v4 uses, so Tailwind utilities override component styles without `!important`. The fonts ship as `woff2` files next to the CSS and are referenced with relative URLs: nothing is loaded from a CDN, which OPEN//77 in-game pages require. In TypeScript, `import '@static-bloom/css'` is typed as a side-effect import.

## Flavors and accents

```html
<html data-flavor="midnight" data-theme="dark">
  <section data-flavor="daybreak" data-theme="light">A light island inside a dark page</section>
  <div data-accent="ion">Primary is ion blue in here</div>
</html>
```

- `data-flavor`: `dusk`, `midnight` (the default on `:root`), `blackout` or `daybreak`. Without the attribute, a light system preference selects Daybreak. Flavors nest.
- `data-theme`: `dark` or `light`, matching the flavor. Tailwind's `dark:` variant and Starlight key off it.
- `data-accent`: any of the 12 accents (`plasma`, `laser`, `ember`, `sodium`, `halogen`, `acid`, `coolant`, `frost`, `ion`, `ultraviolet`, `orchid`, `chrome`) becomes `--sb-primary`, the ring and the link color inside that scope.

`@static-bloom/astro` and `useFlavor` from `@static-bloom/vue` set these attributes for you and persist the choice under the `static-bloom:flavor` storage key.

## Tokens

All tokens are CSS custom properties prefixed `--sb-`.

| Group      | Tokens                                                                                                                                                                                                            |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Palette    | `--sb-base`, `--sb-mantle`, `--sb-crust`, `--sb-surface-0..2`, `--sb-overlay-0..2`, `--sb-subtext-0..1`, `--sb-text`, the 12 accents, `--sb-on-accent`                                                            |
| Surfaces   | `--sb-canvas`, `--sb-canvas-subtle`, `--sb-canvas-sunken`, `--sb-panel`, `--sb-panel-hover`, `--sb-panel-active`                                                                                                  |
| Text       | `--sb-fg`, `--sb-fg-muted`, `--sb-fg-subtle`, `--sb-fg-faint`, `--sb-fg-disabled`                                                                                                                                 |
| Lines      | `--sb-line`, `--sb-line-strong`, `--sb-line-bright`                                                                                                                                                               |
| Intents    | `--sb-primary`, `--sb-secondary`, `--sb-info`, `--sb-success`, `--sb-warning`, `--sb-danger`, each with `--sb-on-*` and `--sb-*-soft`; `--sb-soft-ink` is the per-flavor share of the intent in soft-variant text |
| Misc color | `--sb-ring`, `--sb-link`, `--sb-selection`, `--sb-backdrop`, `--sb-glass`                                                                                                                                         |
| Type       | `--sb-font-display`, `--sb-font-sans`, `--sb-font-mono`, `--sb-text-2xs..7xl`, `--sb-leading-*`, `--sb-tracking-*`                                                                                                |
| Space      | `--sb-space-*` on a 0.25rem grid (`--sb-space-1-5` is 0.375rem)                                                                                                                                                   |
| Shape      | `--sb-radius-xs..2xl`, `--sb-radius-full`, `--sb-shadow-sm/md/lg/overlay`                                                                                                                                         |
| Bloom      | `--sb-glow-color`, `--sb-glow-sm/md/lg`, `--sb-text-glow`, `--sb-gradient-bloom`, `--sb-noise`, `--sb-scanlines`                                                                                                  |
| Motion     | `--sb-duration-instant..slower`, `--sb-ease-standard/out/in/emphasized`                                                                                                                                           |
| Layers     | `--sb-z-dropdown`, `--sb-z-sticky`, `--sb-z-overlay`, `--sb-z-modal`, `--sb-z-popover`, `--sb-z-toast`, `--sb-z-tooltip`                                                                                          |

Glow is full strength on the dark flavors and dimmed on Daybreak. Setting `--sb-glow-color` on an element re-tints its glow.

## Components

| File                                            | Classes                                                                                                                                             |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `btn.css`                                       | `sb-btn` with `sb-btn-solid/soft/outline/ghost/link`, intents, sizes, `sb-btn-icon`, `sb-btn-block`, `sb-btn-group`; loading via `aria-busy="true"` |
| `forms.css`                                     | `sb-label`, `sb-input`, `sb-textarea`, `sb-select`, `sb-checkbox`, `sb-radio`, `sb-switch`, `sb-range`, `sb-input-group`                            |
| `field.css`                                     | `sb-field`, `sb-field-hint`, `sb-field-error`; invalid state via `aria-invalid="true"`                                                              |
| `card.css`                                      | `sb-card` and its header, title, description, body and footer parts, `sb-card-interactive`                                                          |
| `hud-panel.css`                                 | `sb-hud-panel`: glass surface with corner brackets for HUDs over game imagery                                                                       |
| `badge.css`                                     | `sb-badge` in solid, soft and outline, with intents and one class per accent                                                                        |
| `alert.css`                                     | `sb-alert` with intents, title, description and icon                                                                                                |
| `avatar.css`                                    | `sb-avatar` with sizes, square shape, status dot and groups                                                                                         |
| `progress.css`                                  | Native `<progress class="sb-progress">`, indeterminate included                                                                                     |
| `meter.css`                                     | `sb-meter` and the segmented HUD stat bar `sb-stat`                                                                                                 |
| `spinner.css`, `skeleton.css`, `divider.css`    | `sb-spinner`, `sb-skeleton`, `sb-divider` (`sb-divider-neon`)                                                                                       |
| `kbd.css`                                       | `sb-kbd` keycaps and `sb-key-hint` prompt rows                                                                                                      |
| `table.css`                                     | `sb-table` with striped, hover, compact and sticky variants, `sb-table-wrap`, `sb-table-num`                                                        |
| `tabs.css`                                      | `sb-tabs` on ARIA tablist markup, underline and pill variants                                                                                       |
| `accordion.css`                                 | `sb-accordion` on native `<details>`                                                                                                                |
| `dialog.css`                                    | `sb-dialog` on native `<dialog>` with `::backdrop`, sizes and `sb-dialog-drawer`                                                                    |
| `popover.css`, `menu.css`                       | `sb-popover` for `[popover]` elements, `sb-menu` and `sb-menu-item`                                                                                 |
| `tooltip.css`                                   | CSS-only `[data-tooltip]` and a `sb-tooltip` box for script-positioned tooltips                                                                     |
| `toast.css`                                     | `sb-toast` and `sb-toast-region`                                                                                                                    |
| `breadcrumbs.css`, `pagination.css`, `link.css` | `sb-breadcrumbs`, `sb-pagination`, `sb-link`                                                                                                        |
| `code.css`                                      | `sb-code` (inline) and `sb-pre` (blocks)                                                                                                            |
| `prose.css`                                     | `sb-prose` for long-form content                                                                                                                    |
| `container.css`, `layout.css`                   | `sb-container`, `sb-stack`, `sb-cluster`, `sb-grid`, `sb-center`, `sb-spacer`                                                                       |

Typography classes: `sb-h1` to `sb-h6`, `sb-display-sm/md/lg`, `sb-eyebrow`, `sb-lead`, `sb-mono`, `sb-text-muted`, `sb-text-subtle`.
Utilities: `sb-glow`, `sb-glow-sm`, `sb-glow-lg`, `sb-glow-<accent|intent>`, `sb-text-glow`, `sb-static`, `sb-scanlines`, `sb-brackets`, `sb-glass`, `sb-gradient-text`, `sb-flicker`, `sb-pulse-glow`, `sb-sr-only`.

Decorative motion stops under `prefers-reduced-motion: reduce`.

### In-game pages

OPEN//77 renders in-game pages in an embedded Chromium that cannot draw native popups. On those pages, do not use `sb-select` (a styled native `<select>`), native date, time or color inputs, or the CSS-only `[data-tooltip]`; use the Vue components (`SbSelect`, `SbDatePicker`, `SbColorPicker`, `SbTooltip`), which render in the page.

## Demo pages

`demo/index.html` (foundations), `demo/components-a.html` and `demo/components-b.html` show every token and class in every flavor. Run `pnpm build` from the repository root, then open them in a browser, directly from disk or over HTTP.

## For AI agents

This package ships Markdown docs for its exact version in `dist/docs/`, so coding agents can read the API instead of guessing it. Run `npx @static-bloom/cli agents-md` in your project to index them in `AGENTS.md`; the CLI comes from Pkgly too, through the same scope mapping. [AI tools](https://static-bloom.dissidence.ovh/getting-started/ai/) also covers the agent skill, the MCP server and llms.txt.

## Development

```sh
pnpm --filter @static-bloom/css build   # bundles src/ with Lightning CSS into dist/ and copies the fonts
pnpm --filter @static-bloom/css test
```

The bundle targets Chrome 111, Safari 16.4 and Firefox 128.
