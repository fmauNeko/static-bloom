# @static-bloom/cli

Static Bloom for coding agents. Static Bloom is newer than any model's training data, so agents
write it from stale or missing knowledge. Every `@static-bloom/*` package ships Markdown docs for
its exact version in `dist/docs/`; this CLI points agents at them in two ways:

- `agents-md` writes a compressed index of the installed docs into `AGENTS.md`, so the agent reads
  the right file before it writes code. Vercel measured this approach at 100% on their evals,
  against 79% for on-demand retrieval.
- `mcp` serves the same docs over the Model Context Protocol, for clients that prefer tools.

The packages are private, on Pkgly. Before you run the `npx` commands below, including those in
the MCP client configurations, map the scope in your project or user `.npmrc` and set
`PKGLY_NPM_TOKEN` to a token that can read it:

```ini
@static-bloom:registry=https://pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/
//pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/:_authToken=${PKGLY_NPM_TOKEN}
```

## AGENTS.md index

Run it in a project that depends on one or more `@static-bloom/*` packages:

```sh
npx @static-bloom/cli agents-md
```

It reads `node_modules/@static-bloom/*/dist/docs/` and writes a block like this between
`<!-- STATIC-BLOOM-AGENTS-MD-START -->` and `<!-- STATIC-BLOOM-AGENTS-MD-END -->`:

```text
[Static Bloom 0.1.0 docs index]|root: ./node_modules/@static-bloom
|IMPORTANT: Static Bloom is newer than your training data. Prefer retrieval-led reasoning over ...
|foundations (same in every package):css/dist/docs/foundations/{accessibility,color-roles,...}.md
|css/dist/docs:{index.md,components/{accordion,alert,...}.md,families/{...}.md}
|vue/dist/docs:{composables.md,index.md,components/{accordion,alert-dialog,...}.md,families/{...}.md}
```

The command creates the file when it is missing, replaces an existing block and keeps the rest of
the file byte for byte, so it is safe to run again after every upgrade. It exits with code 1 when
no package is installed.

| Option          | Effect                                             |
| --------------- | -------------------------------------------------- |
| `--cwd <dir>`   | Project directory (default: the current directory) |
| `--file <name>` | File to write, relative to `--cwd` (`AGENTS.md`)   |
| `--dry-run`     | Print the block without writing anything           |

Claude Code reads `CLAUDE.md`, not `AGENTS.md`: add a line `@AGENTS.md` to your `CLAUDE.md`. The
command prints a reminder when it finds a `CLAUDE.md` that does not mention `AGENTS.md`.

## MCP server

```sh
npx @static-bloom/cli mcp
```

A stdio server over the docs bundled in the CLI itself, so it works outside any project. Its tools:

| Tool                | Arguments            | Returns                                                                    |
| ------------------- | -------------------- | -------------------------------------------------------------------------- |
| `search-components` | `query?`, `package?` | Components ranked by name, synonyms and purpose (`modal` finds `SbDialog`) |
| `get-component`     | `name`, `sections?`  | A component's docs as Markdown, optionally only some `##` sections         |
| `get-component-api` | `name`               | Props, events and slots of a Vue component and its parts, also structured  |
| `search-docs`       | `query?`, `package?` | Docs pages ranked by title, headings and description                       |
| `get-docs-page`     | `path`, `headings?`  | A docs page, such as `vue/index.md` or `foundations/flavors.md`            |
| `get-tokens`        | `flavor?`            | Semantic color roles and palette colors with their hex values              |

An unknown name returns an error that lists the closest matches.

### Claude Code

```sh
claude mcp add static-bloom -- npx -y @static-bloom/cli mcp
```

### Cursor

```json
// .cursor/mcp.json
{
  "mcpServers": {
    "static-bloom": {
      "command": "npx",
      "args": ["-y", "@static-bloom/cli", "mcp"]
    }
  }
}
```

### VS Code

```json
// .vscode/mcp.json
{
  "servers": {
    "static-bloom": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@static-bloom/cli", "mcp"]
    }
  }
}
```

## Agent skill

`@static-bloom/css` also ships an agent skill (`skills/static-bloom/SKILL.md`) that tells agents to
read these docs before writing Static Bloom code.

## Verification

```sh
pnpm build
pnpm --filter @static-bloom/cli test
pnpm --filter @static-bloom/cli typecheck
```

The build compiles `src/` to `dist/`, then copies each package's `dist/docs/` into
`dist/data/<package>/` and writes `dist/data/index.json`, so build the other packages first
(`pnpm build` at the root does).
