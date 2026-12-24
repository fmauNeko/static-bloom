# syntax=docker/dockerfile:1@sha256:572cebbc2b15e6f84c077742952674889cb63cd5e9b80abdffcbe587b6f19183

# Two images from one build, both listening on port 8080: the site served by unprivileged nginx, the
# default target, with the docs (apps/docs) at /; and the MCP server (@static-bloom/cli) at /mcp, the
# `mcp` target. deploy/ has the Kustomize files for both.
# theme:static-bloom
# The site also has the playground (apps/playground) at /playground/.
# /theme
#
#   docker build --build-arg SITE_URL=https://static-bloom.example.com -t static-bloom .
#   docker run --rm -p 8080:8080 static-bloom
#   docker build --target mcp -t static-bloom-mcp .
#   docker run --rm -p 8080:8080 static-bloom-mcp

# The build output is JavaScript and static files, so the build stages always run on the build
# machine's platform: a multi-platform build compiles once, and only the runtime stages differ per
# target platform.
FROM --platform=$BUILDPLATFORM node:26-trixie-slim@sha256:a74d637856659a6f5bb7e8e815a0c9c0be1901711ae0d0279c1e8a53e8d0c27e AS build
ENV CI=true ASTRO_TELEMETRY_DISABLED=1
WORKDIR /repo

# Node 25 and later ship without Corepack: install the pnpm version pinned in packageManager.
COPY package.json ./
RUN npm install --global "$(node -p "require('./package.json').packageManager.split('+')[0]")"

# Install from the manifests alone, so a source change reuses this layer. Not `pnpm fetch`: the
# install after it writes command shims without the hoisted packages on NODE_PATH, which is where
# the docs build finds the native binding of Astro's Markdown renderer.
COPY pnpm-lock.yaml pnpm-workspace.yaml ./
COPY --parents packages/*/package.json apps/*/package.json ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --store-dir /pnpm/store

COPY tsconfig.base.json ./
COPY packages ./packages
COPY apps ./apps
RUN pnpm build
# theme:static-bloom
RUN pnpm --filter playground build
# /theme

# The MCP server's files: @static-bloom/cli with its production dependencies alone, at the path the
# mcp stage runs them from.
FROM build AS mcp-files
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm --filter @static-bloom/cli deploy --prod --store-dir /pnpm/store /app

FROM build AS docs
# The public URL of the docs, for their sitemap and canonical links. Unset or empty, the docs are
# built for https://static-bloom.dissidence.ovh.
ARG SITE_URL
RUN pnpm --filter docs build

FROM node:26-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33 AS mcp
LABEL org.opencontainers.image.title="Static Bloom MCP server" \
      org.opencontainers.image.description="The Static Bloom docs over the Model Context Protocol, at /mcp" \
      org.opencontainers.image.url="https://github.com/fmauNeko/static-bloom" \
      org.opencontainers.image.source="https://github.com/fmauNeko/static-bloom" \
      org.opencontainers.image.licenses="MIT"
COPY --from=mcp-files /app /app
USER node
EXPOSE 8080
CMD ["node", "/app/dist/cli.js", "mcp", "--http", "--host", "0.0.0.0"]

FROM nginxinc/nginx-unprivileged:1.31-alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e
LABEL org.opencontainers.image.title="Static Bloom docs" \
      org.opencontainers.image.description="The Static Bloom documentation site" \
      org.opencontainers.image.url="https://github.com/fmauNeko/static-bloom" \
      org.opencontainers.image.source="https://github.com/fmauNeko/static-bloom" \
      org.opencontainers.image.licenses="MIT"
# The entrypoint's config helpers have nothing to do here and cannot write a read-only root
# filesystem anyway; keep their notices out of the logs.
ENV NGINX_ENTRYPOINT_QUIET_LOGS=1
COPY --chmod=644 deploy/nginx.conf /etc/nginx/nginx.conf
COPY --from=docs /repo/apps/docs/dist /usr/share/nginx/static-bloom
# theme:static-bloom
COPY --from=build /repo/apps/playground/dist /usr/share/nginx/static-bloom/playground
# /theme
