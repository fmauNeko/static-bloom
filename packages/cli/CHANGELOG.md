# @static-bloom/cli

## 0.2.0

### Minor Changes

- 2ba91ad: Both themes of the design system now come from one source and share one version, on npm under the MIT license. Projects on `@nyxwire/*` 0.1 need a few edits: follow the [upgrade guide](https://nyxwire.dissidence.ovh/getting-started/upgrading/).

### Patch Changes

- bda1c2f: `agents-md` writes blank lines around the index, the shape Prettier gives Markdown, so formatting `AGENTS.md` no longer makes the next run report the block as outdated and rewrite it.
- d1313a8: The `agents-md` block lists the versions it indexes and tells agents to compare them with the installed packages before their first Static Bloom task, and to run its command again when they differ, as after a Renovate update. The paths in the block and that command are relative to the file that holds it, so `--cwd apps/web --file ../../AGENTS.md` indexes a workspace package from the root `AGENTS.md`. The foundations stay listed when `@static-bloom/cli`, which ships none, is installed next to the other packages.
- 63fd03f: `@static-bloom/cli` ships an install guide for coding agents, `dist/docs/install.md`, next to the AI tools and MCP server pages of the docs site. An agent that follows it installs the Static Bloom packages that fit the project's stack where the UI lives, wires them in, and sets up the AGENTS.md index, the MCP server and the agent skill. The MCP server finds these pages with `search-docs`, reads them with `get-docs-page` (`cli/install.md`), points to the guide in its instructions, and returns it as its new `install` prompt.
