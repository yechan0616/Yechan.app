# syntax=docker/dockerfile:1.7

FROM node:24.22.3-slim AS base
RUN npm install -g pnpm@10.34.9
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

FROM base AS prune
COPY . .
RUN pnpm dlx turbo@2.11.13 prune @yechan/web --docker

FROM base AS build
COPY --from=prune /app/out/json/ .
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
  pnpm install --frozen-lockfile
COPY --from=prune /app/out/full/ .
ARG NEXT_PUBLIC_SITE_URL=https://www.yechan.app
ARG CMS_PUBLIC_URL=https://studio.yechan.app
# Build-only placeholders; real values come from deploy/.env at runtime
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
  CMS_PUBLIC_URL=$CMS_PUBLIC_URL \
  CMS_URL=http://studio:3001 \
  REVALIDATE_SECRET=build-only
RUN pnpm turbo run build --filter=@yechan/web

FROM node:24.22.3-slim AS runner
ENV NODE_ENV=production \
  NEXT_TELEMETRY_DISABLED=1 \
  PORT=3000 \
  HOSTNAME=0.0.0.0
WORKDIR /app
COPY --from=build --chown=node:node /app/apps/web/.next/standalone ./
COPY --from=build --chown=node:node /app/apps/web/.next/static ./apps/web/.next/static
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/revalidate').then((r) => process.exit(r.status < 500 ? 0 : 1)).catch(() => process.exit(1))"
CMD ["node", "apps/web/server.js"]
