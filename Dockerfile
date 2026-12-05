# syntax=docker/dockerfile:1@sha256:572cebbc2b15e6f84c077742952674889cb63cd5e9b80abdffcbe587b6f19183

# Two images from one build, both listening on port 8080: the docs (apps/docs) at / and the
# playground (apps/playground) at /playground/ served by unprivileged nginx, the default target,
# and the MCP server (@static-bloom/cli) at /mcp, the `mcp` target. deploy/kubernetes is a
# Kustomize base for both.
#
#   docker build --build-arg SITE_URL=https://static-bloom.example.com -t static-bloom .
#   docker run --rm -p 8080:8080 static-bloom
#   docker build --target mcp -t static-bloom-mcp .
#   docker run --rm -p 8080:8080 static-bloom-mcp

# The build output is JavaScript and static files, so the build stages always run on the build
# machine's platform: a multi-platform build compiles once, and only the runtime stages differ per
# target platform.
FROM --platform=$BUILDPLATFORM node:26-trixie-slim@sha256:0266f6c9d930c7e62881a56f737231ea23fc02b0e96703da0784a09032f71389 AS build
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
RUN pnpm build && pnpm --filter playground build

# The MCP server's files: @static-bloom/cli with its production dependencies alone, at the path the
# mcp stage runs them from.
FROM build AS mcp-files
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm --filter @static-bloom/cli deploy --prod --legacy --store-dir /pnpm/store /app

FROM build AS docs
# The public URL of the docs, for their sitemap and canonical links. Unset or empty, the docs are
# built for https://static-bloom.dissidence.ovh.
ARG SITE_URL
RUN pnpm --filter docs build

FROM node:26-alpine@sha256:454d0b047f8c94058fee4e5c4c05c6ff84eb61989321c334cbb6f343f295a9eb AS mcp
LABEL org.opencontainers.image.title="Static Bloom MCP server" \
      org.opencontainers.image.description="The Static Bloom docs over the Model Context Protocol, at /mcp" \
      org.opencontainers.image.url="https://github.com/fmauNeko/static-bloom" \
      org.opencontainers.image.source="https://github.com/fmauNeko/static-bloom" \
      org.opencontainers.image.licenses="LicenseRef-Proprietary"
COPY --from=mcp-files /app /app
USER node
EXPOSE 8080
CMD ["node", "/app/dist/cli.js", "mcp", "--http", "--host", "0.0.0.0"]

FROM nginxinc/nginx-unprivileged:1.30-alpine@sha256:f5116ed4606f3eb015dd4a8e28cb9b351476dc0ad4bc6e9f93b19cec130cdf03
LABEL org.opencontainers.image.title="Static Bloom docs and playground" \
      org.opencontainers.image.description="The Static Bloom docs at / and playground at /playground/" \
      org.opencontainers.image.url="https://github.com/fmauNeko/static-bloom" \
      org.opencontainers.image.source="https://github.com/fmauNeko/static-bloom" \
      org.opencontainers.image.licenses="LicenseRef-Proprietary"
# The entrypoint's config helpers have nothing to do here and cannot write a read-only root
# filesystem anyway; keep their notices out of the logs.
ENV NGINX_ENTRYPOINT_QUIET_LOGS=1
COPY --chmod=644 deploy/nginx.conf /etc/nginx/nginx.conf
COPY --from=docs /repo/apps/docs/dist /usr/share/nginx/static-bloom
COPY --from=build /repo/apps/playground/dist /usr/share/nginx/static-bloom/playground
