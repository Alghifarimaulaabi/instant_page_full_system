FROM node:26-alpine AS base

# ─── Step 1: Install dependencies ────────────────────────────────────────────
FROM base AS deps
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app

ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0

COPY package.json pnpm-lock.yaml* package-lock.json* pnpm-workspace.yaml* prisma.config.ts ./
COPY prisma ./prisma/

RUN \
  if [ -f pnpm-lock.yaml ]; then \
    corepack enable pnpm && pnpm i --frozen-lockfile --shamefully-hoist; \
  elif [ -f package-lock.json ]; then \
    npm ci; \
  else \
    echo "Lockfile not found." && exit 1; \
  fi

# ─── Step 2: Build the Next.js app (standalone) ───────────────────────────────
FROM base AS builder
RUN apk add --no-cache openssl
WORKDIR /app

ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma client
RUN \
  if [ -f pnpm-lock.yaml ]; then \
    corepack enable pnpm && pnpm exec prisma generate; \
  else \
    npx prisma generate; \
  fi

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

# Build — akan menghasilkan .next/standalone karena output: "standalone" di next.config.ts
RUN \
  if [ -f pnpm-lock.yaml ]; then \
    pnpm run build; \
  else \
    npm run build; \
  fi

# ─── Step 3: Production Runner ────────────────────────────────────────────────
FROM base AS runner
RUN apk add --no-cache openssl

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Buat user non-root untuk keamanan
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Salin hasil standalone build
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Salin prisma schema, config & migrations agar bisa menjalankan prisma db push/migrate di runtime jika perlu
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma
COPY --from=builder --chown=nextjs:nodejs /app/prisma.config.ts ./prisma.config.ts
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/@prisma ./node_modules/@prisma

USER nextjs

EXPOSE 3000

# server.js adalah entry point yang dihasilkan Next.js standalone
CMD ["node", "server.js"]
