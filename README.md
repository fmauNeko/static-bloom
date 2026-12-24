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
| [`@static-bloom/cli`](packages/cli)             | A version-matched AGENTS.md index and an MCP server for coding agents                                     |

| App                                  | What it is                                                                                     |
| ------------------------------------ | ---------------------------------------------------------------------------------------------- |
| [`apps/docs`](apps/docs)             | The documentation site (Starlight, themed with the plugin) and a NIGHT//SHIFT RP showcase page |
| [`apps/playground`](apps/playground) | An in-game UI built with the Vue package, plus an OPEN//77 resource template                   |

## Quick start

The packages are private, on [Pkgly](https://pkg.dissidence.ovh). Map their scope in your project's `.npmrc`, with a Pkgly token that can read the `static-bloom-npm` repository in `PKGLY_NPM_TOKEN`, then install them as usual (`pnpm add @static-bloom/css`):

```ini
@static-bloom:registry=https://pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/
//pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/:_authToken=${PKGLY_NPM_TOKEN}
```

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

- The install guide has a coding agent add the packages that fit the project and set up the tools below. An agent connected to the MCP server runs it as the server's `install` prompt, or reads `cli/install.md` with `get-docs-page`; signed in, [`/install.md`](https://static-bloom.dissidence.ovh/install.md) serves it to paste into a chat.
- `npx @static-bloom/cli agents-md` writes an index of the installed packages' docs into `AGENTS.md`, which agents refresh after an upgrade.
- `npx skills sync` links the `static-bloom` agent skill that ships in `@static-bloom/css`. `npx skills add fmauNeko/static-bloom` installs it from the repository, which works only for people with access to the private repository.
- An MCP server serves the docs to agents: hosted at `https://static-bloom.dissidence.ovh/mcp` behind the Dissidence SSO, or run with `npx @static-bloom/cli mcp`. [MCP server](https://static-bloom.dissidence.ovh/getting-started/mcp/) has the setup for 16 agents.
- [`/llms.txt`](https://static-bloom.dissidence.ovh/llms.txt) and [`/llms-full.txt`](https://static-bloom.dissidence.ovh/llms-full.txt) serve them as text to paste into a chat; like the whole site, they need a sign-in with the Static Bloom role.

The packages are private on Pkgly, so `npx @static-bloom/cli` needs the scope mapping from [Quick start](#quick-start) in the project or user `.npmrc`. [AI tools](https://static-bloom.dissidence.ovh/getting-started/ai/) has the details.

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

The `build:*` scripts take a lock in `.locks/`, so several builds started at the same time write their output one after another. Vue browser tests need Playwright's Chromium once: `pnpm --filter @static-bloom/vue exec playwright install chromium`. The docs build for https://static-bloom.dissidence.ovh; set `SITE_URL` to build them for another host. CI ([`.github/workflows/ci.yaml`](.github/workflows/ci.yaml)) runs these gates, `pnpm format:check` and the docs and playground builds on every pull request and every push to `main`.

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
deploy/
  nginx.conf  nginx configuration of the container image
  kubernetes/ the site and MCP server workloads with the images CI pins
  ingress/    the same workloads plus a standard Ingress
```

## Porting with Nyxwire

Static Bloom and [Nyxwire](https://github.com/fmauNeko/nyxwire) are sibling design systems with the same layout, and improvements go both ways. `pnpm ports` fetches Nyxwire's `main` into the `nyxwire` git remote, then lists the Nyxwire commits to port here and the Static Bloom commits to port there, with the reason recorded for each one that waits:

```sh
pnpm ports           # what to port in both directions, and what waits
pnpm ports --all     # with the ported and skipped commits
git show <sha>       # a Nyxwire commit, once fetched
```

- A commit that ports Nyxwire work names each source commit in a trailer, which is all it needs: `git commit --trailer "Ported-from: fmauNeko/nyxwire@<sha>"`.
- Every other decision about a Nyxwire commit goes in [`ports.json`](ports.json): `pnpm ports todo <sha> <note>`, `defer <sha> <reason>`, `skip <sha> <reason>`, or `ported <sha> <commit>` for a port made without a trailer. Nyxwire's own `ports.json` holds its decisions about Static Bloom's commits.
- Merges and bots' commits never show up, nor do commits that port work from the other side.

## Releasing

Releases go through [Changesets](https://changesets.dev), and every `@static-bloom/*` package shares one version. Describe a change with `pnpm changeset`. On `main`, the release workflow ([`.github/workflows/release.yaml`](.github/workflows/release.yaml)) opens a "chore(release): version packages" pull request from the pending changesets; merging it publishes the new version to the `static-bloom-npm` repository on Pkgly. The workflow signs in with the `PKGLY_NPM_TOKEN` secret, a Pkgly token that can read that repository, to see which versions it already has, and write to it, to publish the others. It publishes every package version the repository lacks, so a release that stopped halfway completes on the next push to `main`.

## Container image

The `Dockerfile` builds the packages, the docs and the playground, and serves them from one unprivileged nginx on port 8080: the docs at `/` and the playground at `/playground/`. The docs are built for https://static-bloom.dissidence.ovh; pass another public URL as `SITE_URL` to serve them from your own host:

```sh
docker build --build-arg SITE_URL=https://static-bloom.example.com -t static-bloom .
docker run --rm -p 8080:8080 static-bloom   # http://localhost:8080 and http://localhost:8080/playground/
```

Its `mcp` target runs the [MCP server](https://static-bloom.dissidence.ovh/getting-started/mcp/) instead, `static-bloom mcp --http` on Node, also on port 8080. CI publishes it as `pkg.dissidence.ovh/ovh-rbx/static-bloom-docker/static-bloom-mcp`, so after `docker login pkg.dissidence.ovh` (any username, a Pkgly token that can read `static-bloom-docker`) it runs without a build:

```sh
docker run --rm -p 8080:8080 pkg.dissidence.ovh/ovh-rbx/static-bloom-docker/static-bloom-mcp   # http://localhost:8080/mcp
docker build --target mcp -t static-bloom-mcp .                                                  # or build it yourself
```

CI ([`.github/workflows/image.yaml`](.github/workflows/image.yaml)) builds both images for amd64 and arm64 on pull requests and on pushes to `main` that change them. On `main` it pushes `pkg.dissidence.ovh/ovh-rbx/static-bloom-docker/static-bloom:sha-<commit>` to the `static-bloom-docker` repository on [Pkgly](https://pkg.dissidence.ovh), built with the `SITE_URL` repository variable and logged in with the `PKGLY_DOCKER_TOKEN` secret (a token that can write to that repository), and the MCP server as `pkg.dissidence.ovh/ovh-rbx/static-bloom-docker/static-bloom-mcp:sha-<commit>`, which is also tagged `latest`. Then it commits both image names, tags and digests to [`deploy/kubernetes/kustomization.yaml`](deploy/kubernetes/kustomization.yaml). That commit lands on `main` after each image build, so pull before you push.

## Kubernetes

[`deploy/kubernetes`](deploy/kubernetes) runs the images CI pinned: for the site, a Deployment (two replicas, non-root, read-only root filesystem with `/tmp` on an `emptyDir`, probes on `/healthz`) and a Service on port 80; for the MCP server, `static-bloom-mcp`, the same pair without the `emptyDir`. Point an Argo CD Application at it (`path: deploy/kubernetes`, `targetRevision: main`) and every new pin rolls out on the next sync; to roll back, revert a pin commit. Argo CD needs read access to this repository, for example through a read-only deploy key. The image repository is private: give the pods of both workloads an image pull Secret of type `kubernetes.io/dockerconfigjson` for `pkg.dissidence.ovh` that holds a token with read access to `static-bloom-docker` (any username works), the same token `docker login pkg.dissidence.ovh` takes.

It ships no route: add your own next to it (for example as a second source of the same Application) that sends `/mcp` to the `static-bloom-mcp` Service and everything else to `static-bloom`, or use [`deploy/ingress`](deploy/ingress), the same workloads with a standard Ingress that does so. Set your host and TLS Secret in `deploy/ingress/ingress.yaml`, then run `kubectl apply -k deploy/ingress`. nginx and the MCP server listen on IPv4 only; on an IPv6-only or IPv6-first cluster, add `listen [::]:8080;` to `deploy/nginx.conf` and start the MCP server with `--host ::`.

## License

Proprietary: Copyright (c) 2026 Florian Maunier, all rights reserved; see [LICENSE](LICENSE). The fonts that `@static-bloom/css` bundles (Oxanium, Geist and JetBrains Mono) are under the SIL Open Font License 1.1; their license texts ship next to them in `dist/fonts`. Static Bloom is an independent project, not affiliated with CD PROJEKT RED or the OPEN//77 team. Cyberpunk 2077 is a trademark of CD PROJEKT RED.
