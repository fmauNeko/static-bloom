---
'@static-bloom/cli': patch
---

`@static-bloom/cli` ships an install guide for coding agents, `dist/docs/install.md`, next to the AI tools and MCP server pages of the docs site. An agent that follows it maps the private registry, installs the Static Bloom packages that fit the project's stack where the UI lives, OPEN//77 in-game interfaces included, wires them in, and sets up the AGENTS.md index, the MCP server and the agent skill. The MCP server finds these pages with `search-docs`, reads them with `get-docs-page` (`cli/install.md`), points to the guide in its instructions, and returns it as its new `install` prompt.
