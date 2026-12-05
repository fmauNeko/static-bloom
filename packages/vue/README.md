# @static-bloom/vue

Static Bloom components for Vue 3: more than 400 `Sb*` components built on [Reka UI](https://reka-ui.com) (accessible, headless primitives) and styled with the Static Bloom Tailwind CSS v4 theme. Every popup (select, combobox, date and color pickers, menus, dialogs, tooltips, toasts) renders in the page DOM through portals, so the components work inside OPEN//77's in-game browser, where native popups do not render.

## Install

The Static Bloom packages are private, on Pkgly: map the `@static-bloom` scope in your project's `.npmrc` before you install, with a Pkgly token that can read the `static-bloom-npm` repository in `PKGLY_NPM_TOKEN`:

```ini
@static-bloom:registry=https://pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/
//pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/:_authToken=${PKGLY_NPM_TOKEN}
```

```sh
pnpm add @static-bloom/vue @static-bloom/tailwind vue
pnpm add -D vite @vitejs/plugin-vue tailwindcss @tailwindcss/vite
```

Add `@lucide/vue` too if you import icons in your own code; the components already bundle the icons they use.

## Set up the styles

The components are styled with Tailwind utilities, so your Tailwind build has to see their class names. In your main stylesheet:

```css
@import 'tailwindcss';
@import '@static-bloom/tailwind';
@import '@static-bloom/vue/tailwind.css';
```

The first line is Tailwind, the second the Static Bloom theme (tokens, the four flavors and the bundled fonts), and the third registers this package's built files as a Tailwind source. Add the Vite plugin:

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({ plugins: [vue(), tailwindcss()] })
```

## Use the components

Import what you use (tree-shakable) and wrap the app in `SbProvider` once:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  SbButton,
  SbProvider,
  SbSelect,
  SbSelectContent,
  SbSelectItem,
  SbSelectTrigger,
  SbSelectValue,
} from '@static-bloom/vue'

const district = ref('watson')
</script>

<template>
  <SbProvider>
    <SbSelect v-model="district">
      <SbSelectTrigger aria-label="District"><SbSelectValue /></SbSelectTrigger>
      <SbSelectContent>
        <SbSelectItem value="watson">Watson</SbSelectItem>
        <SbSelectItem value="heywood">Heywood</SbSelectItem>
      </SbSelectContent>
    </SbSelect>
    <SbButton intent="primary">Spawn</SbButton>
  </SbProvider>
</template>
```

`app.use(StaticBloomPlugin)` registers every `Sb*` component globally instead; that is convenient for prototypes but defeats tree-shaking.

`SbProvider` sets up Reka's configuration (SSR-safe ids, direction, locale), the tooltip provider and the toast provider:

| Prop                  | Default          | Effect                                                       |
| --------------------- | ---------------- | ------------------------------------------------------------ |
| `flavor`              | none             | Scopes a flavor to the subtree (`data-flavor`, `data-theme`) |
| `accent`              | none             | Scopes an accent to the subtree (`data-accent`)              |
| `dir`                 | `'ltr'`          | Reading direction for every primitive                        |
| `locale`              | `'en'`           | Locale for every primitive, dates included                   |
| `teleportTo`          | `body`           | Where portalled content is mounted                           |
| `tooltipDelay`        | `300`            | Tooltip open delay in ms                                     |
| `tooltipSkipDelay`    | `200`            | Window to open the next tooltip without delay, in ms         |
| `toastDuration`       | `5000`           | Toast visible duration in ms                                 |
| `toastSwipeDirection` | `'right'`        | Swipe direction that dismisses a toast                       |
| `toastLabel`          | `'Notification'` | Screen-reader label of the toast region                      |
| `toastLimit`          | none             | Maximum number of toasts visible at once                     |
| `tooltip`             | none             | Other Reka `TooltipProvider` props, passed as-is             |

Every component takes a `class` prop merged with tailwind-merge, so your utilities override the defaults cleanly. `cn()` and `tv()` (tailwind-variants preconfigured with the Static Bloom merge rules) are exported for your own components.

## Components

| Family             | Components                                                                                                                                                                                                                                                                                                  |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Foundations        | `SbProvider`, `SbFlavorSelect`, `useFlavor`, `StaticBloomPlugin`, `cn`, `tv`                                                                                                                                                                                                                                |
| Actions and HUD    | `SbButton`, `SbButtonGroup`, `SbToggle`, `SbToggleGroup`, `SbToolbar`, `SbBadge`, `SbKbd`, `SbKeyHint`, `SbCard`, `SbSeparator`, `SbAvatar`, `SbAvatarGroup`, `SbAspectRatio`, `SbSkeleton`, `SbSpinner`, `SbAlert`, `SbLink`, `SbProgress`, `SbRating`, `SbTable`, `SbHudPanel`, `SbStatBar`, `SbNeonText` |
| Forms              | `SbLabel`, `SbInput`, `SbInputGroup`, `SbTextarea`, `SbField`, `SbForm`, `SbCheckbox`, `SbCheckboxGroup`, `SbRadioGroup`, `SbSwitch`, `SbSlider`, `SbNumberField`, `SbPinInput`, `SbTagsInput`, `SbEditable`, `SbTagGroup`                                                                                  |
| Selection          | `SbSelect`, `SbCombobox`, `SbAutocomplete`, `SbListbox`                                                                                                                                                                                                                                                     |
| Date and time      | `SbCalendar`, `SbRangeCalendar`, `SbDateField`, `SbDateRangeField`, `SbTimeField`, `SbTimeRangeField`, `SbDatePicker`, `SbDateRangePicker`, `SbMonthPicker`, `SbMonthRangePicker`, `SbYearPicker`, `SbYearRangePicker`                                                                                      |
| Color              | `SbColorArea`, `SbColorField`, `SbColorSlider`, `SbColorSwatch`, `SbColorSwatchPicker`, `SbColorPicker`                                                                                                                                                                                                     |
| Overlays and menus | `SbDialog`, `SbAlertDialog`, `SbSheet`, `SbDrawer`, `SbPopover`, `SbTooltip`, `SbHoverCard`, `SbDropdownMenu`, `SbContextMenu`, `SbMenubar`, `SbToaster` + `useToast`                                                                                                                                       |
| Navigation         | `SbTabs`, `SbAccordion`, `SbCollapsible`, `SbNavigationMenu`, `SbPagination`, `SbBreadcrumb`, `SbStepper`, `SbTree`, `SbScrollArea`, `SbSplitterGroup`                                                                                                                                                      |

Compound components export their parts under the same prefix and follow Reka's anatomy (`SbDialog`, `SbDialogTrigger`, `SbDialogContent`, `SbDialogTitle`, …). Dates use `@internationalized/date` values (`CalendarDate`, `Time`). The documentation site (`apps/docs`, section Vue) has a live example, the anatomy and the props of each main component.

## Flavors

`SbFlavorSelect` is a five-way segmented control (Auto, Dusk, Midnight, Blackout, Daybreak). `useFlavor()` gives you the same state: `flavor` (the preference, `auto` included), `resolvedFlavor`, `isDark`, `flavors` and `setFlavor()`. It sets `data-flavor`, `data-theme` and `color-scheme` on `<html>`, follows the system preference while on Auto, and persists the choice under the `static-bloom:flavor` storage key. On a page that runs the Astro or Starlight flavor runtime (`window.staticBloom`), it delegates to that runtime and stays in sync with the page's own flavor select.

## Toasts

Mount `SbToaster` once inside `SbProvider`, then call `useToast()` anywhere:

```ts
import { useToast } from '@static-bloom/vue'

const { toast, dismiss } = useToast()
const id = toast({
  title: 'Job accepted',
  description: 'Meet the client in Watson.',
  intent: 'success',
})
```

Options: `title`, `description`, `intent` (`primary`, `secondary`, `neutral`, `info`, `success`, `warning`, `danger`), `duration`, `action` (`{ label, onClick }`) and `icon`. `SbToaster`'s `position` is `top-right`, `top-left`, `top-center`, `bottom-right` (default), `bottom-left` or `bottom-center`.

## Server rendering and Astro

The components render on the server: `SbProvider` passes Vue's `useId` to Reka so ids match after hydration, and `useFlavor` touches `window` only after mount. In Astro, add `@astrojs/vue` and hydrate interactive components with `client:visible` or `client:load`; give each island its own `SbProvider`.

## In-game pages (OPEN//77)

- Build with Vite and `base: './'`; in-game pages are served from an isolated origin.
- Start in Blackout (`<html data-flavor="blackout" data-theme="dark">`) and keep the document background transparent so the game shows through; put backgrounds on panels.
- Use these components for anything that pops up; never native `<select>`, date, time or color inputs, or `title` tooltips.
- Everything is bundled: fonts come with `@static-bloom/tailwind`, icons are compiled in, nothing loads from a CDN.

`apps/playground` in this repository is a complete in-game example with an OPEN//77 resource template.

## For AI agents

This package ships Markdown docs for its exact version in `dist/docs/`, so coding agents can read the API instead of guessing it. Run `npx @static-bloom/cli agents-md` in your project to index them in `AGENTS.md`; the CLI comes from Pkgly too, through the same scope mapping. [AI tools](https://static-bloom.dissidence.ovh/getting-started/ai/) also covers the agent skill, the MCP server and llms.txt.

## Development

```sh
pnpm --filter @static-bloom/vue build      # Vite library build (one file per module) + vue-tsc declarations
pnpm --filter @static-bloom/vue test       # Vitest: a browser project (Chromium) and an SSR project (Node)
pnpm --filter @static-bloom/vue typecheck
pnpm dev:vue                               # the component showcase in packages/vue/dev
```

Browser tests need Playwright's Chromium once: `pnpm --filter @static-bloom/vue exec playwright install chromium`. Accessibility checks run axe-core once animations have settled. When several test runs share the machine, give each its own Vite cache with `SB_VITE_CACHE_DIR`.
