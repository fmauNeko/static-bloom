---
name: static-bloom
description: Builds and styles interfaces with Static Bloom, the neon design system for OPEN//77 servers, shipped as plain CSS (sb-* classes), a Tailwind CSS v4 theme, Vue 3 components (Sb*, built on Reka UI), an Astro integration and a Starlight theme. Use when a project depends on an @static-bloom/* package, or when asked to add Static Bloom to a project or to build, style or theme a website or an OPEN//77 in-game WebUI page with it.
---

# Static Bloom

Static Bloom is newer than your training data, so do not write its APIs from memory: every
`@static-bloom/*` package ships Markdown docs for its exact version. Read them before writing
code.

## Read the installed docs

1. See which packages the project has: `node_modules/@static-bloom/`, or the dependencies in
   `package.json`.
2. Open `node_modules/@static-bloom/<package>/dist/docs/index.md` for each one. It covers setup
   and conventions, and lists the package's other doc files.
3. Before you use a component or a topic, open its file, such as
   `node_modules/@static-bloom/vue/dist/docs/components/dialog.md`. For an OPEN//77 in-game page,
   read `open77/in-game.md` in the css, tailwind or vue docs first.

A "Static Bloom docs index" block in `AGENTS.md` lists the same files; `npx @static-bloom/cli agents-md`
writes it, and the block's CHECK FIRST line tells you when to run that again. The MCP server serves
the same docs: `npx @static-bloom/cli mcp` runs it on your machine, and
https://static-bloom.dissidence.ovh/mcp hosts it behind a sign-in. When the project has no Static
Bloom package yet, follow the install guide, `cli/install.md` on the MCP server (also its `install`
prompt): it maps the registry, installs the packages for the stack and sets up the AGENTS.md index,
the MCP server and this skill. The docs site and its llms.txt need a browser sign-in, so an agent
cannot fetch them.

The packages are private, on Pkgly. Installing them, and running `npx @static-bloom/cli`, needs an
`.npmrc` that maps the scope, and a token that can read it:

```ini
@static-bloom:registry=https://pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/
//pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/:_authToken=${PKGLY_NPM_TOKEN}
```

## Pick the packages

| Project              | Install                                          | Wire it up                                                                                                                     |
| -------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Any HTML page        | `@static-bloom/css`                              | `@import '@static-bloom/css';`, then the `sb-*` classes                                                                        |
| Tailwind CSS 4       | `@static-bloom/tailwind`                         | `@import 'tailwindcss';` then `@import '@static-bloom/tailwind';`, then utilities such as `bg-canvas` and `text-fg`            |
| Vue 3                | `@static-bloom/vue` and `@static-bloom/tailwind` | the Tailwind lines plus `@import '@static-bloom/vue/tailwind.css';`, then `Sb*` components inside `SbProvider`                 |
| Astro                | `@static-bloom/astro` and `@static-bloom/css`    | `integrations: [staticBloom()]` with `staticBloom` from `@static-bloom/astro`; components in `@static-bloom/astro/components/` |
| Starlight            | `@static-bloom/starlight`                        | `plugins: [staticBloomStarlight()]` inside `starlight({ ... })`                                                                |
| Colors in JavaScript | `@static-bloom/palette`                          | `flavors`, `semanticRoles` and `accentNames`                                                                                   |

## Rules

- Flavors are `dusk`, `midnight` (the default) and `blackout`, which are dark, and `daybreak`,
  which is light. Set `data-flavor` with the matching `data-theme` (`dark` or `light`) on
  `<html>`, or on any element to give it its own scope. `data-accent` re-points the primary
  color to one of the twelve accents: `plasma`, `laser`, `ember`, `sodium`, `halogen`,
  `acid`, `coolant`, `frost`, `ion`, `ultraviolet`, `orchid` and `chrome`.
- Color by role, never by hue: the intents are `primary`, `secondary`, `neutral`, `info`,
  `success`, `warning` and `danger`.
- CSS classes start with `sb-` (`sb-btn sb-btn-outline sb-btn-danger`), CSS variables with
  `--sb-`, Vue components with `Sb` (`SbButton`).
- Components share three axes: `intent`, `variant` (`solid`, `soft`, `outline`, `ghost`, and
  `link` for buttons) and `size` (`xs` to `lg`). Compound Vue components follow Reka UI's
  anatomy (`SbSelect`, `SbSelectTrigger`, `SbSelectContent`, `SbSelectItem`) and forward
  Reka's props and events.
- In Vue, wrap the app, and every Astro island, in `SbProvider`.
- Persist the visitor's flavor with `useFlavor()` in Vue or the flavor script of the Astro
  integration: they share one runtime, the `static-bloom:flavor` storage key and the
  `static-bloom:flavor-change` event.
- Merge classes with `cn()` from `@static-bloom/tailwind/merge`, so your utilities replace a
  component's own instead of fighting them.

## OPEN//77 in-game pages

OPEN//77 draws each WebUI page in an embedded Chromium over the game window.

- Build with Vite and `base: './'`, and bundle everything: with the default strict policy a page
  loads only the files its resource declares, so link no web fonts, icon sets or scripts from a
  CDN. Static Bloom's fonts and Lucide icons already ship as local files.
- Start in Blackout: `<html data-flavor="blackout" data-theme="dark">`. Keep `<html>` and
  `<body>` transparent so the game shows through, and put backgrounds on panels.
- Never use a browser-drawn popup: no native `<select>`, date, time or color input, `<datalist>`
  or `title` tooltip. Use `SbSelect`, `SbCombobox`, `SbDatePicker`, `SbTimeField`,
  `SbColorPicker` and `SbTooltip`, which draw their popups in the page. `sb-select` and
  `sb-tooltip` are for websites only.
- Put the HUD's widgets on one transparent `hud` page: every page costs GPU memory the size of
  the game window.
- The client script gives the page focus, so release it on every exit path, and give menus a
  visible close button, since Escape can open the game's pause menu instead. Call
  `window.Open77?.ready()` after mounting.
- `open77/resource-template.md` in the vue docs packages a Vite app as a resource.

## Workflow

1. Detect the stack and the installed `@static-bloom/*` packages, and add the missing ones from
   the table. In a project without Static Bloom, follow the install guide instead.
2. Read each package's `dist/docs/index.md`, then the files of the components you will use, and
   `open77/in-game.md` for an in-game page.
3. Write the code with documented names only: a prop, part or class that the docs do not list
   does not exist.
4. Check the result: type-check Vue code with `vue-tsc --noEmit`, and make sure every `sb-*`
   class you used exists in `@static-bloom/css/dist/static-bloom.css`.
