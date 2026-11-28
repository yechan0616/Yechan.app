# syntax=docker/dockerfile:1.7

FROM node:24.22.3-slim AS base
RUN npm install -g pnpm@10.34.9
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

FROM base AS prune
COPY . .
RUN pnpm dlx turbo@2.11.13 prune @yechan/studio --docker

FROM base AS build
COPY --from=prune /app/out/json/ .
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
  pnpm install --frozen-lockfile
COPY --from=prune /app/out/full/ .
# Build-only placeholders; real values come from deploy/.env at runtime
ENV DATABASE_URI=postgres://build:build@localhost:5432/build \
  PAYLOAD_SECRET=build-only \
  STUDIO_URL=https://studio.yechan.app \
  WEB_URL=https://www.yechan.app \
  REVALIDATE_SECRET=build-only
RUN pnpm turbo run build --filter=@yechan/studio \
  && rm -rf apps/studio/.next/cache apps/studio/.next/standalone

FROM base AS prod-deps
COPY --from=prune /app/out/json/ .
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
  pnpm install --frozen-lockfile --prod

# Runs with `next start` (not standalone) so `pnpm migrate` and other Payload CLI scripts work
FROM base AS runner
ENV NODE_ENV=production \
  PORT=3001 \
  MEDIA_DIR=/data/media
COPY --from=prod-deps --chown=node:node /app ./
COPY --from=prune --chown=node:node /app/out/full/ ./
COPY --from=build --chown=node:node /app/apps/studio/.next ./apps/studio/.next
RUN mkdir -p /data/media && chown node:node /data/media
USER node
WORKDIR /app/apps/studio
EXPOSE 3001
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3001/api/users/me').then((r) => process.exit(r.status < 500 ? 0 : 1)).catch(() => process.exit(1))"
CMD ["pnpm", "start"]
