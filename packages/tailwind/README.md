# @static-bloom/tailwind

CSS-first Static Bloom theme for Tailwind CSS 4.3, plus a typed class merger using tailwind-merge 3.7. The CSS entry imports `@static-bloom/css/tokens.css`; it does not import the component/reset layer or font files.

## Setup

The package is private, on Pkgly: map the `@static-bloom` scope in your project's `.npmrc` before you install, with a Pkgly token that can read the `static-bloom-npm` repository in `PKGLY_NPM_TOKEN`:

```ini
@static-bloom:registry=https://pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/
//pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/:_authToken=${PKGLY_NPM_TOKEN}
```

```sh
pnpm add @static-bloom/tailwind
```

Use the project's Tailwind Vite plugin or CLI, then put these imports in the consumer stylesheet:

```css
@import 'tailwindcss';
@import '@static-bloom/tailwind';
@import '@static-bloom/vue/tailwind.css';
```

The third line registers the Vue package's distributed component sources. Omit it when using only CSS. The root entry also loads the locally bundled Oxanium, Geist, and JetBrains Mono font files (no network needed, which OPEN//77 in-game pages require). Import `@static-bloom/tailwind/theme.css` instead to get the theme without the fonts, e.g. when another entry already loads `@static-bloom/css/fonts.css`.

Set flavor and theme together on the document or a nested scope:

```html
<html data-flavor="midnight" data-theme="dark">
  <body class="bg-canvas text-fg font-sans">
    <button class="bg-primary text-on-primary rounded-md glow-sm glow-primary">Connect</button>
  </body>
</html>
```

All mappings use `@theme inline`, so generated declarations reference `var(--sb-...)` directly. Runtime flavor/accent changes need no recompilation. For example, `bg-primary/20` emits `color-mix(in oklab, var(--sb-primary) 20%, transparent)` inside Tailwind's color-mix feature query.

## Color tokens

Every key below works with Tailwind color utilities such as `bg-*`, `text-*`, `border-*`, `ring-*`, `fill-*`, `stroke-*`, `outline-*`, `decoration-*`, `caret-*`, and opacity modifiers. Semantic keys map to the same-named `--sb-<key>` token. Raw keys remove only the initial `sb-` when finding their CSS token.

| Role                | Complete color keys                                                                                                                                                           |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Raw neutral palette | `sb-crust`, `sb-mantle`, `sb-base`, `sb-surface-0`, `sb-surface-1`, `sb-surface-2`, `sb-overlay-0`, `sb-overlay-1`, `sb-overlay-2`, `sb-subtext-0`, `sb-subtext-1`, `sb-text` |
| Raw accent palette  | `sb-plasma`, `sb-laser`, `sb-ember`, `sb-sodium`, `sb-halogen`, `sb-acid`, `sb-coolant`, `sb-frost`, `sb-ion`, `sb-ultraviolet`, `sb-orchid`, `sb-chrome`                     |
| Surfaces            | `canvas`, `canvas-subtle`, `canvas-sunken`, `panel`, `panel-hover`, `panel-active`                                                                                            |
| Foreground          | `fg`, `fg-muted`, `fg-subtle`, `fg-faint`, `fg-disabled`                                                                                                                      |
| Lines               | `line`, `line-strong`, `line-bright`                                                                                                                                          |
| Intents             | `primary`, `on-primary`, `secondary`, `on-secondary`, `info`, `on-info`, `success`, `on-success`, `warning`, `on-warning`, `danger`, `on-danger`                              |
| Other               | `ring`, `link`, `backdrop`, `glass`                                                                                                                                           |

Raw palette keys are always prefixed. In particular, `text-base` stays Tailwind's font-size utility; `bg-sb-base` selects the raw base color. Defining an unprefixed raw base color would cause Tailwind 4.3.5 to interpret `text-base` as a color.

## Other theme utilities

| Category | Complete names                                                                                                             | Token mapping                                           |
| -------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Fonts    | `font-display`, `font-sans`, `font-mono`                                                                                   | `--sb-font-display`, `--sb-font-sans`, `--sb-font-mono` |
| Radius   | `rounded-xs`, `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl` (including Tailwind directional forms) | `--sb-radius-xs` through `--sb-radius-2xl`              |
| Shadows  | `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-overlay`                                                                    | corresponding `--sb-shadow-*`                           |
| Easing   | `ease-standard`, `ease-out`, `ease-in`, `ease-emphasized`                                                                  | corresponding `--sb-ease-*`                             |

Tailwind's existing typography sizes, spacing, default animations, `rounded-full`, and other defaults remain available.

## Animations

Each name has a matching `sb-` keyframe inside `@theme`:

- `animate-flicker`, `animate-scan`, `animate-pulse-glow`, `animate-glitch`, `animate-shimmer`.
- `animate-fade-in`, `animate-fade-out`, `animate-zoom-in`, `animate-zoom-out`.
- `animate-slide-in-from-top`, `animate-slide-in-from-bottom`, `animate-slide-in-from-left`, `animate-slide-in-from-right`.
- `animate-slide-out-to-top`, `animate-slide-out-to-bottom`, `animate-slide-out-to-left`, `animate-slide-out-to-right`.
- `animate-collapsible-down`, `animate-collapsible-up`: use `--reka-collapsible-content-height`.
- `animate-accordion-down`, `animate-accordion-up`: use `--reka-accordion-content-height`.

Entrance/exit timing uses the duration/easing tokens. Flicker, scan, pulse-glow, glitch, and shimmer loop. Apply scan to a moving decorative layer; shimmer needs a background image sized larger than the element (for example `bg-bloom bg-size-[200%_100%]`). Use `overflow-hidden` on height-animated accordion/collapsible content. The functional animation utility disables theme animations under `prefers-reduced-motion: reduce`, including variant forms such as `hover:animate-pulse-glow` and Tailwind's default named animations.

## Custom utilities

| Utility                      | Effect                                                                                              |
| ---------------------------- | --------------------------------------------------------------------------------------------------- |
| `glow`, `glow-sm`, `glow-lg` | Box shadow from `--sb-glow-md`, `--sb-glow-sm`, `--sb-glow-lg`                                      |
| `glow-*`                     | Set `--sb-glow-color` from a theme color; combine with a glow size                                  |
| `text-glow`                  | Text shadow from `--sb-text-glow`                                                                   |
| `text-glow-*`                | Set the same `--sb-glow-color`; combine with `text-glow`                                            |
| `static`                     | Grain background from `--sb-noise`; also retains Tailwind's built-in `position: static` declaration |
| `scanlines`                  | Background image from `--sb-scanlines`                                                              |
| `brackets`                   | Eight 1px gradient strokes forming four 8px corner brackets in `currentColor`                       |
| `bg-bloom`                   | Background image from `--sb-gradient-bloom`                                                         |
| `text-bloom`                 | Bloom background clipped to transparent text                                                        |
| `glass`                      | `--sb-glass` background with `--sb-blur-md` backdrop blur                                           |

Functional colors support all semantic keys and all `sb-` palette keys, plus Tailwind's retained default colors: `glow-primary`, `glow-sb-ion`, `text-glow-fg`, `text-glow-red-500`. Short raw effect aliases also work (`glow-ion`, `text-glow-plasma`), resolving prefixed palette values without exposing unprefixed raw color keys. Glow/text-glow share a color, so the last color class wins when merged.

Grain, scanlines, brackets, and bloom backgrounds each own `background-image`; use separate nested layers to combine them. For grain on a positioned element, put `static` on a decorative child rather than depending on it to preserve positioning. `text-bloom` and `glass` are composite utilities: overriding one constituent property leaves the rest in place. Do not combine `text-bloom` with a text-color class when gradient text is intended.

## Variants

| Variants                                       | Attribute                                  |
| ---------------------------------------------- | ------------------------------------------ |
| `dark:`, `light:`                              | `data-theme="dark"` / `data-theme="light"` |
| `dusk:`, `midnight:`, `blackout:`, `daybreak:` | matching `data-flavor`                     |

Each variant matches both the attributed element and its descendants using `:where(...)`. For example: `dark:bg-sb-crust daybreak:bg-canvas`. These are attribute variants, so set the attributes explicitly; they do not infer `data-theme` from `data-flavor`. As with Tailwind's ancestor dark selector, a nested light scope does not cancel an outer dark ancestor match.

## Class merging

```ts
import { cn, twMergeConfig } from '@static-bloom/tailwind/merge'
import type {
  ClassValue,
  ClassDictionary,
  TwMergeConfig,
  StaticBloomClassGroupIds,
} from '@static-bloom/tailwind/merge'

cn('glow glow-ion', 'glow-lg') // 'glow-ion glow-lg'
cn('text-sm text-fg') // 'text-sm text-fg'
cn('bg-canvas', { 'bg-panel': true }, [false, 'p-4']) // 'bg-panel p-4'
```

`cn(...inputs: readonly ClassValue[]): string` accepts strings, numbers/bigints, booleans, null/undefined, nested readonly arrays, and objects with truthy values. Falsy values are omitted; `true` alone adds no class. It uses no clsx dependency.

The configuration extends tailwind-merge v3. Glow sizes share the box-shadow group; glow colors have an independent group. Text glow belongs to text-shadow; its colors share the glow-color group. Grain, scanlines, brackets, and bloom backgrounds belong to background-image. Fonts, radius, shadows, and animations extend their standard theme scales. `glass` deduplicates and replaces preceding background colors/backdrop blurs. `text-bloom` deduplicates independently because it sets several properties. `static` is removed from the positioning merge group so positioning overrides do not silently discard grain.

Use the same object with another tailwind-merge instance:

```ts
import { extendTailwindMerge } from 'tailwind-merge'
import { twMergeConfig } from '@static-bloom/tailwind/merge'

const merge = extendTailwindMerge(twMergeConfig)
```

Tailwind Variants 4 requires the configuration entry point (its default entry throws when passed `twMergeConfig`):

```ts
import { createTV } from 'tailwind-variants/config'
import { twMergeConfig } from '@static-bloom/tailwind/merge'

export const tv = createTV({ twMergeConfig })
```

## Opt out of Tailwind's default colors

Keep the reset before Static Bloom's mappings in import order:

```css
@import 'tailwindcss';
@import './palette-reset.css';
@import '@static-bloom/tailwind';
```

In `palette-reset.css`:

```css
@theme {
  --color-*: initial;
}
```

This removes default colors while retaining Static Bloom's raw and semantic colors. A reset placed after Static Bloom would remove those mappings too.

## Verification

`pnpm --filter @static-bloom/tailwind build` emits `dist/merge.js` and `dist/merge.d.ts`. `pnpm --filter @static-bloom/tailwind test` runs Vitest in Node, compiling real CSS import fixtures through the installed `@tailwindcss/node` compiler and testing class merging. Compile tests resolve the Node compiler from the installed Tailwind package's dependency context, without adding a direct dependency.

This package provides styling primitives; WCAG 2.2 AA for a consumer depends on the chosen foreground/background pair, layout, and interactions. Compile tests verify token resolution and reduced-motion output; they do not certify a rendered interface's contrast, focus, target size, keyboard use, or reflow.

## For AI agents

This package ships Markdown docs for its exact version in `dist/docs/`, so coding agents can read the API instead of guessing it. Run `npx @static-bloom/cli agents-md` in your project to index them in `AGENTS.md`; the CLI comes from Pkgly too, through the same scope mapping. [AI tools](https://static-bloom.dissidence.ovh/getting-started/ai/) also covers the agent skill, the MCP server and llms.txt.
