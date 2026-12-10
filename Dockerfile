# --- DEPENDENCIES ---
FROM docker.io/library/node:24-alpine AS deps
WORKDIR /app

RUN npm install -g pnpm@12.23.0
RUN apk add --no-cache libc6-compat
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./

RUN pnpm install --frozen-lockfile

# --- MIGRATOR ---
FROM deps AS migrator

COPY drizzle.config.ts ./
COPY drizzle ./drizzle
COPY data/db/schema.ts ./data/db/schema.ts

CMD [ "node_modules/.bin/drizzle-kit", "migrate" ]

# --- BUILD ---
FROM docker.io/library/node:24-alpine AS build
WORKDIR /app

RUN npm install -g pnpm@12.23.0
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN pnpm build

# --- RUNNER ---
FROM docker.io/library/node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
ENV NEXT_TELEMETRY_DISABLED=1

RUN apk add --no-cache libc6-compat \
  && addgroup -S nodejs && adduser -S nextjs -G nodejs

COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=build --chown=nextjs:nodejs /app/public ./public

RUN mkdir -p .next && chown nextjs:nodejs .next
USER nextjs

EXPOSE 3000
CMD [ "node", "server.js" ]
