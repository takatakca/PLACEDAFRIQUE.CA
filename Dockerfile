# syntax=docker/dockerfile:1
FROM node:22-bookworm-slim AS build
WORKDIR /app
RUN npm install --global --no-audit --no-fund bun@1.4.5
COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile
COPY vite.config.ts tsconfig.json components.json ./
COPY src ./src
COPY public ./public
ARG SOURCE_COMMIT
ENV NITRO_PRESET=node-server
RUN node -e 'if (!/^[a-f0-9]{40}$/.test(process.env.SOURCE_COMMIT)) throw Error("Full SOURCE_COMMIT required")' \
    && bun run build

FROM node:22-bookworm-slim AS runtime
WORKDIR /app
ARG SOURCE_COMMIT
LABEL org.opencontainers.image.revision=$SOURCE_COMMIT
ENV NODE_ENV=production NITRO_HOST=0.0.0.0 NITRO_PORT=3000 \
    PUBLIC_SITE_URL=https://placeafrique.on2go.ca PLACE_AFRIQUE_REVISION=$SOURCE_COMMIT
COPY --from=build /app/.output ./.output
COPY scripts/check-container.mjs ./scripts/
USER node
# Exercise the final filesystem and runtime with only loopback available.
RUN --network=none node scripts/check-container.mjs "$SOURCE_COMMIT"
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
    CMD ["node", "scripts/check-container.mjs", "--health"]
CMD ["node", ".output/server/index.mjs"]
