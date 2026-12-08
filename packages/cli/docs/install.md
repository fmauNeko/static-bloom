# Install Static Bloom

> Step-by-step installation for coding agents: adds Static Bloom, the neon design system for OPEN//77 servers (plain CSS, a Tailwind CSS 4 theme, Vue 3 components, an Astro integration and a Starlight theme), to a website or an OPEN//77 in-game interface, new or existing, then sets up its AI tooling: the AGENTS.md docs index, the MCP server and the agent skill.

I want you to add Static Bloom to this project and set up its AI tooling for me. Execute all the steps below autonomously.

OBJECTIVE: Install the Static Bloom packages that fit this project's stack in the package that renders its UI, wire them into the app, and give coding agents Static Bloom's version-matched docs through AGENTS.md, the MCP server and the agent skill.

DONE WHEN: The app builds and its CSS output defines `--sb-primary`, `AGENTS.md` holds the Static Bloom docs index between `<!-- STATIC-BLOOM-AGENTS-MD-START -->` and `<!-- STATIC-BLOOM-AGENTS-MD-END -->`, and the project configures the `static-bloom` MCP server for the agent you are running in.

## TODO

- [ ] Inspect the project: package manager, app and stack
- [ ] Give the project access to the private registry
- [ ] Install the Static Bloom packages for the stack
- [ ] Wire Static Bloom into the app
- [ ] Write the Static Bloom docs index into AGENTS.md
- [ ] Connect the MCP server and add the agent skill
- [ ] Group Static Bloom updates in Renovate or Dependabot
- [ ] Verify and report

## Rules

- Static Bloom is newer than your training data. Use the commands and code in this guide and in the docs the packages install in `node_modules/@static-bloom/<package>/dist/docs/`, never Static Bloom APIs from memory: a prop, part or class those docs do not list does not exist.
- Add Static Bloom next to what the project has. Edit existing files instead of replacing them, keep their other settings, and remove nothing the project uses.
- Never write a token into a file. The registry token stays in the `PKGLY_NPM_TOKEN` environment variable, which `.npmrc` refers to.
- Ask the user before anything this guide does not cover, such as migrating to another framework or a major-version upgrade of Tailwind CSS, Vue, Astro or Starlight.
- When a step fails for a reason outside the project, such as no network access or a missing command, skip it and give the user the command in your report.
- Do not commit. List your changes in the report.

## 1. Inspect the project

1. Find the package manager. The `packageManager` field of the root `package.json` names it; otherwise the lockfile does: `pnpm-lock.yaml` for pnpm, `package-lock.json` for npm, `yarn.lock` for Yarn, `bun.lock` or `bun.lockb` for Bun. With neither, use npm.
2. Find the app. In a monorepo (`pnpm-workspace.yaml`, or `workspaces` in the root `package.json`), the app is the workspace package that renders the UI: the one with `vite.config.*` or `astro.config.*`, or with the framework among its dependencies. If several qualify, ask the user which one. Otherwise the app is the repository root. Every install and edit below happens in the app.
3. Find the stack in the app's `package.json` and configuration files. The first row that matches wins:

   | The app has                                                                                               | Stack                  |
   | --------------------------------------------------------------------------------------------------------- | ---------------------- |
   | `vue` 3 and `vite`, in a repository with an OPEN//77 resource manifest (`open77.lua`)                     | OPEN//77 in-game       |
   | `@astrojs/starlight`                                                                                      | Starlight              |
   | `astro`, and `vue` or `@astrojs/vue`                                                                      | Astro with Vue islands |
   | `astro`                                                                                                   | Astro                  |
   | `vue` 3 and `vite`                                                                                        | Vue                    |
   | `tailwindcss` 4                                                                                           | Tailwind               |
   | anything else: plain HTML, React, Svelte, Angular, Solid, Next.js, Nuxt, a server-rendered or static site | CSS                    |

   An OPEN//77 interface built without Vue gets its stack from the other rows; follow the rules of the OPEN//77 in-game section anyway.

4. Check the versions. The Tailwind, Vue, OPEN//77 in-game and Astro with Vue islands stacks need Tailwind CSS 4.3 or later; `@static-bloom/vue` needs Vue 3.5 or later, `@static-bloom/astro` Astro 7, and `@static-bloom/starlight` Starlight 0.42 or 0.43. When the app has `tailwindcss` 3 (usually with a `tailwind.config.js`), leave Tailwind as it is, use the Astro stack for an Astro app and the CSS stack otherwise, and say in your report that the Tailwind theme and the Vue components need Tailwind CSS 4. When Vue, Astro or Starlight is older than required, stop and ask the user.
5. With no `package.json` at all, ask the user which framework to start with (Vite with Vue for an OPEN//77 interface), create the project with its official starter, install its dependencies, and start this guide again.

## 2. Give the project access to the registry

The `@static-bloom/*` packages are private, on Pkgly. Installing them, and running `npx @static-bloom/cli`, needs the scope mapped to the registry and a token that can read it.

1. Look for an `.npmrc` in the app's directory and at the repository root. If neither maps the `@static-bloom` scope, add these two lines to the `.npmrc` at the repository root, creating it if needed and keeping its other lines:

   ```ini
   @static-bloom:registry=https://pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/
   //pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/:_authToken=${PKGLY_NPM_TOKEN}
   ```

   pnpm, npm, Yarn 1 and Bun read this file. Yarn 2 and later (a project with `.yarnrc.yml`) do not: stop and ask the user how to give it access.

2. Check that `PKGLY_NPM_TOKEN` is set, without printing it: `node -e "process.exit(process.env.PKGLY_NPM_TOKEN ? 0 : 1)"` exits with code 0 when it is. When it is not, stop and ask the user to set it, in the environment you run in, to a Pkgly token that can read the `static-bloom-npm` repository.

## 3. Install the packages

Install these in the app with its package manager, and skip the ones it already has:

| Stack                  | Dependencies                                                                            | Dev dependencies                                      |
| ---------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| CSS                    | `@static-bloom/css`                                                                     | `@static-bloom/cli`                                   |
| Tailwind               | `@static-bloom/tailwind`                                                                | `@static-bloom/cli`                                   |
| Vue                    | `@static-bloom/vue` `@static-bloom/tailwind`                                            | `@static-bloom/cli` `tailwindcss` `@tailwindcss/vite` |
| OPEN//77 in-game       | `@static-bloom/vue` `@static-bloom/tailwind`                                            | `@static-bloom/cli` `tailwindcss` `@tailwindcss/vite` |
| Astro                  | `@static-bloom/astro` `@static-bloom/css`                                               | `@static-bloom/cli`                                   |
| Astro with Vue islands | `@static-bloom/astro` `@static-bloom/vue` `@static-bloom/tailwind` `@astrojs/vue` `vue` | `@static-bloom/cli` `tailwindcss` `@tailwindcss/vite` |
| Starlight              | `@static-bloom/starlight`                                                               | `@static-bloom/cli`                                   |

`@static-bloom/cli` writes the AGENTS.md index and can run the MCP server locally, at the version of the other Static Bloom packages. Add `@static-bloom/palette` as well only when code needs the colors as JavaScript values.

| Package manager | Dependencies             | Dev dependencies            | In workspace package `<name>`, from the root |
| --------------- | ------------------------ | --------------------------- | -------------------------------------------- |
| pnpm            | `pnpm add <packages>`    | `pnpm add -D <packages>`    | `pnpm --filter <name> add ...`               |
| npm             | `npm install <packages>` | `npm install -D <packages>` | add `-w <name>`                              |
| Yarn            | `yarn add <packages>`    | `yarn add -D <packages>`    | `yarn workspace <name> add ...`              |
| Bun             | `bun add <packages>`     | `bun add -d <packages>`     | run it in the package's directory instead    |

Then check that `node_modules/@static-bloom/<package>/dist/docs/index.md` exists for every Static Bloom package you installed, in the app's directory or, when the package manager hoists dependencies, at the repository root. Read the `index.md` of the stack's main package (`css`, `tailwind`, `vue`, `astro` or `starlight`; `vue` for an in-game interface): it documents the setup below for the installed version.

## 4. Wire Static Bloom into the app

Static Bloom has four flavors: `dusk`, `midnight` (the default) and `blackout` are dark, and `daybreak` is light. A page picks one with `data-flavor` and the matching `data-theme` (`dark` or `light`) on `<html>`. Follow the section for the stack.

### CSS

1. Import the bundle at the top of the global stylesheet, the one every page loads. If the app has none, create one and import it from the entry point or the root layout.

   ```css
   @import '@static-bloom/css';
   ```

   Without a bundler, link `node_modules/@static-bloom/css/dist/static-bloom.css` from the pages instead.

2. Set the flavor on `<html>`, in `index.html` or the root layout: `<html data-flavor="midnight" data-theme="dark">`.
3. Style elements with the `sb-*` classes, such as `<button class="sb-btn">`.

### Tailwind

1. Import the theme right after Tailwind, in the stylesheet that imports `tailwindcss`:

   ```css
   @import 'tailwindcss';
   @import '@static-bloom/tailwind';
   ```

2. Set the flavor on `<html>`, as for the CSS stack.
3. Use the semantic utilities, such as `bg-canvas`, `text-fg`, `bg-primary` and `text-on-primary`.

### Vue

1. Add the Tailwind plugin to the Vite configuration, next to the Vue plugin:

   ```ts
   import { defineConfig } from 'vite'
   import vue from '@vitejs/plugin-vue'
   import tailwindcss from '@tailwindcss/vite'

   export default defineConfig({ plugins: [vue(), tailwindcss()] })
   ```

2. Start the stylesheet that `src/main.ts` imports with these three lines, without repeating one that is already there. If there is none, create `src/style.css` and import it there.

   ```css
   @import 'tailwindcss';
   @import '@static-bloom/tailwind';
   @import '@static-bloom/vue/tailwind.css';
   ```

3. Wrap the root component's template in `SbProvider`, keeping its content, and import components by name where you use them:

   ```vue
   <script setup lang="ts">
   import { SbProvider } from '@static-bloom/vue'
   </script>

   <template>
     <SbProvider>
       <!-- the existing template -->
     </SbProvider>
   </template>
   ```

4. Set the flavor on `<html>` in `index.html`: `<html lang="en" data-flavor="midnight" data-theme="dark">`.

### OPEN//77 in-game

OPEN//77 draws the page in an embedded Chromium over the game window. Follow the Vue section, then:

1. Build with relative asset URLs, since bundled pages are served from an isolated virtual origin:

   ```ts
   export default defineConfig({ base: './', plugins: [vue(), tailwindcss()] })
   ```

2. Start in Blackout, the highest-contrast flavor over game imagery: `<html lang="en" data-flavor="blackout" data-theme="dark">`. Keep `<html>` and `<body>` transparent so the game shows through, and put backgrounds on panels.
3. Tell the client script that the page is ready once the app has mounted. The bridge only exists in the game, so declare it as optional, in `src/open77.d.ts`:

   ```ts
   interface Window {
     Open77?: { ready(): void }
   }
   ```

   Then call `window.Open77?.ready()` in `src/main.ts`, right after `mount('#app')`.

4. The resource manifest, `open77.lua`, declares the page and the files it may load, relative to the manifest, next to which the built `dist/` is copied: `web_ui_page "dist/index.html"` and `web_files { "dist/**" }`. Add them when the manifest declares no page; when it declares another one, leave it and say so in your report.
5. Never use a browser-drawn popup: no native `<select>`, date, time or color input, `<datalist>` or `title` tooltip. Use `SbSelect`, `SbCombobox`, `SbDatePicker`, `SbTimeField`, `SbColorPicker` and `SbTooltip`, which draw their popups in the page. Load nothing from a CDN: the page loads only the files its resource declares. Read `open77/in-game.md` and `open77/resource-template.md` in the `vue` docs before writing in-game UI.

### Astro

1. Add the integration to the `integrations` of `astro.config.*`, next to the existing ones. It injects the flavor script into every page and imports `@static-bloom/css`.

   ```js
   import { defineConfig } from 'astro/config'
   import staticBloom from '@static-bloom/astro'

   export default defineConfig({
     integrations: [staticBloom()],
   })
   ```

2. Use the `sb-*` classes in pages. `@static-bloom/astro/components/Layout.astro` renders a complete document, and `@static-bloom/astro/components/FlavorSelect.astro` a flavor picker.

### Astro with Vue islands

1. Register the Vue renderer, the integration without its stylesheet, and the Tailwind plugin, next to the existing settings:

   ```js
   import { defineConfig } from 'astro/config'
   import vue from '@astrojs/vue'
   import tailwindcss from '@tailwindcss/vite'
   import staticBloom from '@static-bloom/astro'

   export default defineConfig({
     integrations: [vue(), staticBloom({ styles: false })],
     vite: { plugins: [tailwindcss()] },
   })
   ```

2. Put the three lines of the Vue stack at the top of the global stylesheet, and import it in the layout every page uses. If there is none, create `src/styles/global.css`.
3. Wrap the content of every Vue island in `SbProvider`, and hydrate the island with a `client:*` directive, such as `client:visible`.

### Starlight

1. Add `staticBloomStarlight()` to the `plugins` of the existing `starlight({ ... })` call in `astro.config.*`, keeping its other options. It is a Starlight plugin, not an Astro integration, and it brings the flavor runtime, so do not add `@static-bloom/astro` as well.

   ```js
   import { defineConfig } from 'astro/config'
   import starlight from '@astrojs/starlight'
   import staticBloomStarlight from '@static-bloom/starlight'

   export default defineConfig({
     integrations: [starlight({ title: 'My docs', plugins: [staticBloomStarlight()] })],
   })
   ```

## 5. Write the docs index into AGENTS.md

Run the CLI in the directory that holds `node_modules/@static-bloom`: the app, or the repository root when the package manager hoists dependencies.

```sh
npx -y @static-bloom/cli agents-md
```

It writes an index of the installed packages' docs into `AGENTS.md`, between `<!-- STATIC-BLOOM-AGENTS-MD-START -->` and `<!-- STATIC-BLOOM-AGENTS-MD-END -->`, creating the file when needed and keeping the rest of it. When that directory is not the repository root, keep the index in the root `AGENTS.md`, which every agent reads: run the command from the root with `--cwd` set to that directory and `--file` set to the root `AGENTS.md`, relative to it, such as `npx -y @static-bloom/cli agents-md --cwd apps/web --file ../../AGENTS.md`.

The block lists the versions it indexes and tells agents to run its command again when the installed versions differ, after a Renovate update for example, so it stays current with nothing else to set up.

Claude Code reads `CLAUDE.md`, not `AGENTS.md`. If you are Claude Code, or the repository has a `CLAUDE.md`, make sure the `CLAUDE.md` next to `AGENTS.md` contains the line `@AGENTS.md`, and create it with that line if it does not exist.

## 6. Connect the MCP server and add the agent skill

The Static Bloom MCP server gives agents tools to search the components and the docs. Static Bloom hosts it at `https://static-bloom.dissidence.ovh/mcp` (Streamable HTTP), behind the Dissidence SSO: the agent signs in as the OAuth client `402675318063694258`, in the browser, with an account that holds the Static Bloom role. Add it to the project configuration of the agent you are running in, so everyone working on the project gets it, and do the same for any other agent of this table that the repository already configures. In an existing file, add the `static-bloom` entry and keep the other servers.

| Agent          | Project configuration                                                                                                                                                                                                               |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code    | Run `claude mcp add --scope project --transport http --client-id 402675318063694258 static-bloom https://static-bloom.dissidence.ovh/mcp`, which writes `.mcp.json`                                                                 |
| Codex          | `.codex/config.toml`, read in trusted projects: a `[mcp_servers.static-bloom]` table with `url = "https://static-bloom.dissidence.ovh/mcp"`, and a `[mcp_servers.static-bloom.oauth]` table with `client_id = "402675318063694258"` |
| Cursor         | `.cursor/mcp.json`: `{ "mcpServers": { "static-bloom": { "url": "https://static-bloom.dissidence.ovh/mcp", "auth": { "CLIENT_ID": "402675318063694258" } } } }`                                                                     |
| GitHub Copilot | `.mcp.json`: `{ "mcpServers": { "static-bloom": { "type": "http", "url": "https://static-bloom.dissidence.ovh/mcp", "oauth": { "clientId": "402675318063694258" }, "tools": ["*"] } } }`                                            |
| Gemini CLI     | `.gemini/settings.json`: `{ "mcpServers": { "static-bloom": { "httpUrl": "https://static-bloom.dissidence.ovh/mcp", "oauth": { "enabled": true, "clientId": "402675318063694258" } } } }`                                           |
| OpenCode 2     | `opencode.jsonc`: `{ "mcp": { "servers": { "static-bloom": { "type": "remote", "url": "https://static-bloom.dissidence.ovh/mcp", "oauth": { "client_id": "402675318063694258" } } } } }`                                            |
| OpenCode 1     | `opencode.json`: `{ "mcp": { "static-bloom": { "type": "remote", "url": "https://static-bloom.dissidence.ovh/mcp", "oauth": { "clientId": "402675318063694258" }, "enabled": true } } }`                                            |
| Another agent  | Its section in `node_modules/@static-bloom/cli/dist/docs/mcp.md`, or in `cli/mcp.md` through the `get-docs-page` tool when the Static Bloom MCP server is connected                                                                 |

An agent with no setting for the client ID uses the local server, `npx -y @static-bloom/cli mcp`, instead. The agent starts it outside the project, so it needs the two registry lines of step 2 in the user's `~/.npmrc`: give them to the user rather than editing that file. Agents load MCP servers when they start, so the server is available from the next session, which asks the user to sign in the first time it connects (Codex: `codex mcp login static-bloom`).

Then link the `static-bloom` agent skill, which teaches agents Static Bloom's conventions and where its docs are. It ships inside `@static-bloom/css`, which every stack installs directly or through another Static Bloom package, so it updates with the packages. Run this in the repository root, adding `-r` when the app is a workspace package; it links the skill for the agent it runs in:

```sh
npx -y skills sync -y
```

## 7. Group Static Bloom updates

The `@static-bloom/*` packages are released together and depend on each other's exact versions, so update them in one pull request. If the repository configures Renovate (`renovate.json`, `.github/renovate.json`, `.renovaterc` or a similar file), add this rule to its `packageRules`:

```json
{ "matchPackageNames": ["@static-bloom/**"], "groupName": "static-bloom" }
```

If it configures Dependabot (`.github/dependabot.yml`), add this group to its `npm` entry:

```yaml
groups:
  static-bloom:
    patterns: ['@static-bloom/*']
```

Both need read access to the private registry to find new versions. When their configuration has no credentials for `pkg.dissidence.ovh`, say so in your report rather than adding a token yourself. Skip this step when the repository uses neither.

## 8. Verify and report

1. Run the app's build and, if it has one, its type-check script. Fix what your changes broke.
2. Search the build output, such as `dist/`, for `--sb-primary` to confirm that the Static Bloom styles are in. If the app has no build step, check that its pages load the stylesheet.
3. Check that `AGENTS.md` holds the Static Bloom block and that the MCP configuration has the `static-bloom` entry.
4. Report the stack you found, the packages and versions you installed and where, the files you changed, and anything you skipped and why. If the app had its own styles, say that the base styles of Static Bloom, and of Tailwind if you added it, now apply to every page. Say that every install of the project, in CI included, needs `PKGLY_NPM_TOKEN`. For an in-game interface, list the in-game rules of step 4. Tell the user to restart their agent so it loads the MCP server and the skill, and to sign in when the agent first connects.

For anything else, read the docs the packages install in `node_modules/@static-bloom/<package>/dist/docs/`, or search them through the MCP server. The docs site, https://static-bloom.dissidence.ovh, needs a browser sign-in, so agents cannot fetch its pages.

EXECUTE NOW: Complete the above TODO list to achieve: The app builds and its CSS output defines `--sb-primary`, `AGENTS.md` holds the Static Bloom docs index, and the project configures the `static-bloom` MCP server for the agent you are running in.
