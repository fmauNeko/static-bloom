# @static-bloom/cli

Static Bloom for coding agents. Static Bloom is newer than any model's training data, so agents
write it from stale or missing knowledge. Every `@static-bloom/*` package ships Markdown docs for
its exact version in `dist/docs/`; this CLI points agents at them in two ways:

- `agents-md` writes a compressed index of the installed docs into `AGENTS.md`, so the agent reads
  the right file before it writes code. Vercel measured this approach at 100% on their evals,
  against 79% for on-demand retrieval.
- `mcp` serves the same docs over the Model Context Protocol, for clients that prefer tools.

Its own `dist/docs/` holds the install guide that agents follow to add Static Bloom to a project
and set these tools up, next to the AI tools and MCP setup pages of the documentation site.

The packages are private, on Pkgly. Before you run the `npx` commands below, including those in
the local MCP client configurations, map the scope in your project or user `.npmrc` and set
`PKGLY_NPM_TOKEN` to a token that can read it:

```ini
@static-bloom:registry=https://pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/
//pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/:_authToken=${PKGLY_NPM_TOKEN}
```

## Install guide

`dist/docs/install.md` is a task list for coding agents: it finds the project's package manager,
workspace and stack, maps the registry, installs and wires the matching `@static-bloom/*`
packages, then sets up the AGENTS.md index, the MCP server and the agent skill. The docs site
needs a sign-in, so agents get the guide from the MCP server: as its `install` prompt
(`/mcp__static-bloom__install` in Claude Code), or on request:

```text
Read cli/install.md with the Static Bloom MCP server's get-docs-page tool and follow it to add Static Bloom to this project.
```

The docs site also serves it at `/install.md`, to open signed in and paste into a chat.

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
|CHECK FIRST: this index covers css@0.1.0,vue@0.1.0. Before your first Static Bloom task in a ...
|foundations (same in every package):css/dist/docs/foundations/{accessibility,color-roles,...}.md
|css/dist/docs:{index.md,components/{accordion,alert,...}.md,families/{...}.md}
|vue/dist/docs:{composables.md,index.md,components/{accordion,alert-dialog,...}.md,families/{...}.md}
```

The command creates the file when it is missing, replaces an existing block and keeps the rest of
the file byte for byte, so it is safe to run again after every upgrade. It exits with code 1 when
no package is installed.

The CHECK FIRST line lists the indexed versions and the command that rewrites the block. An agent
that finds other versions installed, after a Renovate update for example, runs that command before
its first Static Bloom task, so the index keeps up with upgrades. Paths in the block and in the
command are relative to the file that holds it: `--cwd apps/web --file ../../AGENTS.md` indexes a
workspace package from the root `AGENTS.md`.

| Option          | Effect                                             |
| --------------- | -------------------------------------------------- |
| `--cwd <dir>`   | Project directory (default: the current directory) |
| `--file <name>` | File to write, relative to `--cwd` (`AGENTS.md`)   |
| `--dry-run`     | Print the block without writing anything           |

Claude Code reads `CLAUDE.md`, not `AGENTS.md`: add a line `@AGENTS.md` to your `CLAUDE.md`. The
command prints a reminder when it finds a `CLAUDE.md` that does not mention `AGENTS.md`.

## MCP server

The same docs over the Model Context Protocol, for agents that prefer tools. Static Bloom hosts the
server at `https://static-bloom.dissidence.ovh/mcp` (Streamable HTTP, behind the Dissidence SSO),
so an agent that takes an OAuth client ID needs one configuration entry and nothing installed:

```sh
claude mcp add --transport http --client-id 402675318063694258 static-bloom https://static-bloom.dissidence.ovh/mcp
```

The CLI runs the same server on your machine, with the docs of its own version bundled, so it
works outside any project. An agent starts it outside your project, so put the scope mapping above
in your user `~/.npmrc`:

```sh
npx @static-bloom/cli mcp          # stdio, for an agent that starts the server itself
npx @static-bloom/cli mcp --http   # Streamable HTTP at http://127.0.0.1:8080/mcp
```

| Option          | Default     | Effect                                                     |
| --------------- | ----------- | ---------------------------------------------------------- |
| `--http`        | off         | Serve Streamable HTTP at `/mcp` instead of stdio           |
| `--host <addr>` | `127.0.0.1` | Address to listen on; `0.0.0.0` listens on every interface |
| `--port <n>`    | `8080`      | Port to listen on                                          |

The HTTP server keeps no session and answers `/healthz` for health checks. On a loopback address
it refuses any `Host` or `Origin` header that is not loopback, so a web page cannot reach it
through DNS rebinding.

With `STATIC_BLOOM_OAUTH_ISSUER` set, the HTTP server makes agents sign in: it publishes its OAuth
protected resource metadata (RFC 9728) at `/.well-known/oauth-protected-resource/mcp`, answers a
request without a valid access token with a `401` challenge, and checks each token with the
authorization server's introspection endpoint (RFC 7662). `static-bloom --help` lists the
variables, and
[MCP server](https://static-bloom.dissidence.ovh/getting-started/mcp/#run-your-own-server)
explains them.

The `pkg.dissidence.ovh/ovh-rbx/static-bloom-docker/static-bloom-mcp` image runs the HTTP server,
with the docs of the repository's `main` branch. It is private: run `docker login
pkg.dissidence.ovh` with any username and a Pkgly token that can read `static-bloom-docker`, then
`docker run --rm -p 8080:8080 pkg.dissidence.ovh/ovh-rbx/static-bloom-docker/static-bloom-mcp`.

[MCP server](https://static-bloom.dissidence.ovh/getting-started/mcp/) has the hosted and local
setup for Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, OpenCode 1 and 2, Devin, Zed,
JetBrains AI Assistant, Kiro, Cline, Amp, Goose, Crush and Claude Desktop. The tools:

| Tool                | Arguments            | Returns                                                                           |
| ------------------- | -------------------- | --------------------------------------------------------------------------------- |
| `search-components` | `query?`, `package?` | Components ranked by name, synonyms and purpose (`modal` finds `SbDialog`)        |
| `get-component`     | `name`, `sections?`  | A component's docs as Markdown, optionally only some `##` sections                |
| `get-component-api` | `name`               | Props, events and slots of a Vue component and its parts, also structured         |
| `search-docs`       | `query?`, `package?` | Docs pages ranked by title, headings and description                              |
| `get-docs-page`     | `path`, `headings?`  | A docs page, such as `vue/index.md`, `foundations/flavors.md` or `cli/install.md` |
| `get-tokens`        | `flavor?`            | Semantic color roles and palette colors with their hex values                     |

An unknown name returns an error that lists the closest matches. The server also has one prompt,
`install`, which returns the install guide.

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
