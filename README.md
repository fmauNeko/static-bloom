# Static Bloom

A neon design system: one palette, four flavors, and matching implementations for plain CSS, Tailwind CSS v4, Vue 3, Astro and Starlight. This repository publishes it in two themes, from one source:

| Theme                                               | Packages          | Made for                                                                                                                  |
| --------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| [Static Bloom](https://static-bloom.dissidence.ovh) | `@static-bloom/*` | [OPEN//77](https://open2077.net) servers: their websites, and the in-game pages the game renders in its embedded Chromium |
| [Nyxwire](https://nyxwire.dissidence.ovh)           | `@nyxwire/*`      | Any website or app that wants an indigo neon look, with cut corners and gradient "wire" edges                             |

Both have the same components, options and accessibility guarantees, under their own names (`SbButton` and `NwButton`, `sb-btn` and `nw-btn`). The rest of this page describes Static Bloom; [Two themes, one source](#two-themes-one-source) says how Nyxwire follows from it.

Static Bloom's identity is refined neon: soft radii, one-pixel "tube" hairlines, bloom glow, static grain and HUD corner brackets. It is deliberately not the red and yellow chamfered look of Cyberpunk 2077; the palette's gate script keeps every dark accent measurably away from the game's UI colors.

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
| [`@static-bloom/cli`](packages/cli)             | A version-matched AGENTS.md index and an MCP server for coding agents                                     |

| App                                  | What it is                                                                                     |
| ------------------------------------ | ---------------------------------------------------------------------------------------------- |
| [`apps/docs`](apps/docs)             | The documentation site (Starlight, themed with the plugin) and a NIGHT//SHIFT RP showcase page |
| [`apps/playground`](apps/playground) | An in-game UI built with the Vue package, plus an OPEN//77 resource template                   |

## Quick start

Install the packages you need, such as `pnpm add @static-bloom/css`.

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

## AI agents

Every package ships Markdown docs for its exact version in `dist/docs/`, generated from the documentation site and from the component types, so coding agents read the API instead of guessing it:

- The install guide, [`/install.md`](https://static-bloom.dissidence.ovh/install.md), has a coding agent add the packages that fit the project and set up the tools below.
- `npx @static-bloom/cli agents-md` writes an index of the installed packages' docs into `AGENTS.md`, which agents refresh after an upgrade.
- `npx skills add fmauNeko/static-bloom` installs the `static-bloom` agent skill, and `npx skills sync` links the one that ships in `@static-bloom/css`.
- An MCP server serves the docs to agents: hosted at `https://static-bloom.dissidence.ovh/mcp`, or run with `npx @static-bloom/cli mcp`. [MCP server](https://static-bloom.dissidence.ovh/getting-started/mcp/) has the setup for 16 agents.
- [`/llms.txt`](https://static-bloom.dissidence.ovh/llms.txt) and [`/llms-full.txt`](https://static-bloom.dissidence.ovh/llms-full.txt) serve them as text.

[AI tools](https://static-bloom.dissidence.ovh/getting-started/ai/) has the details.

## Development

Requirements: Node.js 22.18 or newer and pnpm 12 (pinned in `packageManager`).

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
| `pnpm theme nyxwire`                       | Generate Nyxwire into `.themes/nyxwire`                |

The `build:*` scripts take a lock in `.locks/`, so several builds started at the same time write their output one after another. Vue browser tests need Playwright's Chromium once: `pnpm --filter @static-bloom/vue exec playwright install chromium`. The docs build for https://static-bloom.dissidence.ovh; set `SITE_URL` to build them for another host. CI ([`.github/workflows/ci.yaml`](.github/workflows/ci.yaml)) runs these gates, `pnpm format:check` and the docs and playground builds on every pull request and every push to `main`, once for each theme.

```text
packages/
  palette/    colors, roles, contrast gate
  css/        tokens, fonts, base, typography, components, demo pages
  tailwind/   Tailwind v4 theme and merge config
  vue/        Vue components, tests and dev showcase
  astro/      Astro integration and components
  starlight/  Starlight plugin
  cli/        AGENTS.md index and MCP server
apps/
  docs/       documentation site
  playground/ in-game UI example and OPEN//77 resource template
themes/
  nyxwire/    what makes Nyxwire: its names, palette, fonts, look and pages
deploy/
  nginx.conf  nginx configuration of the container image
  base/       the site and MCP server workloads
  kubernetes/ Static Bloom's workloads with the images CI pins
  nyxwire/    Nyxwire's workloads with the images CI pins
  ingress/    Static Bloom's workloads plus a standard Ingress
```

## Two themes, one source

The source is written once, as Static Bloom. `pnpm theme nyxwire` writes a complete copy of it to `.themes/nyxwire`, where every command of this repository works too:

```sh
pnpm theme nyxwire
cd .themes/nyxwire
pnpm install && pnpm build && pnpm test
pnpm dev:docs
```

[`scripts/theme.ts`](scripts/theme.ts) does three things:

1. It renames the brand, the prefixes, the flavors and the accents, as [`themes/nyxwire/theme.json`](themes/nyxwire/theme.json) maps them, and leaves out the files that file excludes.
2. It drops the passages between a `theme:static-bloom` and a `/theme` comment line, such as notes about in-game pages.
3. It copies the files of `themes/nyxwire/replace` over the ones they replace, and those of `themes/nyxwire/add` next to them. It fails when a replacement has no original any more, or an addition has one.

Never edit `.themes/`; change the source or `themes/nyxwire` and run the command again. It only writes what changed.

Nyxwire was a repository of its own until version 0.1.2; its history is part of this one. [Upgrading](https://nyxwire.dissidence.ovh/getting-started/upgrading/) lists what changed for its users.

## Releasing

Releases go through [Changesets](https://changesets.dev), and every package of both themes shares one version. Describe a change with `pnpm changeset`, for the `@static-bloom/*` packages it touches: Nyxwire's changelogs follow. On `main`, the release workflow ([`.github/workflows/release.yaml`](.github/workflows/release.yaml)) opens a "chore(release): version packages" pull request from the pending changesets, and merging it publishes the new version of both themes to npm with [trusted publishing](https://docs.npmjs.com/trusted-publishers): no npm token is stored, and every version carries provenance.

npm only accepts a trusted publisher for a package that already exists. Reserve a new package by staging an empty version, from a folder outside the repository: npm then creates the package with a `0.0.0-stage` placeholder. Let it trust the workflow after that:

```sh
npm login
echo '{ "name": "@static-bloom/<package>", "version": "0.0.1" }' > package.json
npm stage publish --access public
npm trust github @static-bloom/<package> --repo fmauNeko/static-bloom --file release.yaml --allow-publish --yes
```

Do the same for `@nyxwire/<package>`. The staged version is never approved, so reject it on npmjs.com. A new trusted publisher expires after two days unless a release goes through it, so do this right before merging the version pull request. The workflow's publish job only runs while the `NPM_TRUSTED_PUBLISHING` repository variable is `true`.

## Container image

The `Dockerfile` builds the packages, the docs and the playground, and serves them from one unprivileged nginx on port 8080: the docs at `/` and the playground at `/playground/`. The docs are built for https://static-bloom.dissidence.ovh; pass another public URL as `SITE_URL` to serve them from your own host:

```sh
docker build --build-arg SITE_URL=https://static-bloom.example.com -t static-bloom .
docker run --rm -p 8080:8080 static-bloom   # http://localhost:8080 and http://localhost:8080/playground/
```

Its `mcp` target runs the [MCP server](https://static-bloom.dissidence.ovh/getting-started/mcp/) instead, `static-bloom mcp --http` on Node, also on port 8080. CI publishes it as `ghcr.io/fmauneko/static-bloom-mcp`:

```sh
docker run --rm -p 8080:8080 ghcr.io/fmauneko/static-bloom-mcp   # http://localhost:8080/mcp
docker build --target mcp -t static-bloom-mcp .                  # or build it yourself
```

For Nyxwire, run the same commands in `.themes/nyxwire`; it has no playground.

CI ([`.github/workflows/image.yaml`](.github/workflows/image.yaml)) builds the images of both themes for amd64 and arm64 on pull requests and on pushes to `main` that change them. On `main` it pushes `ghcr.io/fmauneko/static-bloom:sha-<commit>` and `ghcr.io/fmauneko/static-bloom-mcp:sha-<commit>`, the latter also tagged `latest`, and the same for `nyxwire`. Then it commits the image names, tags and digests to [`deploy/kubernetes/kustomization.yaml`](deploy/kubernetes/kustomization.yaml) and [`deploy/nyxwire/kustomization.yaml`](deploy/nyxwire/kustomization.yaml). Those commits land on `main` after each image build, so pull before you push.

## Kubernetes

[`deploy/kubernetes`](deploy/kubernetes) runs the images CI pinned: for the site, a Deployment (two replicas, non-root, read-only root filesystem with `/tmp` on an `emptyDir`, probes on `/healthz`) and a Service on port 80; for the MCP server, `static-bloom-mcp`, the same pair without the `emptyDir`. [`deploy/nyxwire`](deploy/nyxwire) runs the same workloads for Nyxwire. Point an Argo CD Application at either (`targetRevision: main`) and every new pin rolls out on the next sync; to roll back, revert a pin commit.

It ships no route: add your own next to it (for example as a second source of the same Application) that sends `/mcp` to the `static-bloom-mcp` Service and everything else to `static-bloom`, or use [`deploy/ingress`](deploy/ingress), the same workloads with a standard Ingress that does so. Set your host and TLS Secret in `deploy/ingress/ingress.yaml`, then run `kubectl apply -k deploy/ingress`. nginx and the MCP server listen on IPv4 only; on an IPv6-only or IPv6-first cluster, add `listen [::]:8080;` to `deploy/nginx.conf` and start the MCP server with `--host ::`.

## License

[MIT](LICENSE). The fonts that `@static-bloom/css` bundles (Oxanium, Geist and JetBrains Mono) and those of `@nyxwire/css` (Space Grotesk, Inter and Martian Mono) are under the SIL Open Font License 1.1; their license texts ship next to them in `dist/fonts`. Static Bloom is an independent project, not affiliated with CD PROJEKT RED or the OPEN//77 team. Cyberpunk 2077 is a trademark of CD PROJEKT RED.
