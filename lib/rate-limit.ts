import crypto from "crypto";
import { prisma } from "@/lib/prisma";

const rateLimitMap = new Map<string, { count: number; lastReset: number }>();

/**
 * Legacy in-memory rate limiter (retained for synchronous callers such as /api/leads).
 * Do not use for multi-instance auth limits on serverless deployments.
 */
export function checkRateLimit(
  identifier: string,
  limit: number,
  windowMs: number
): { success: boolean; headers: Headers } {
  const now = Date.now();
  let data = rateLimitMap.get(identifier);

  if (!data || now - data.lastReset > windowMs) {
    data = { count: 0, lastReset: now };
  }

  const isAllowed = data.count < limit;
  if (isAllowed) {
    data.count++;
  }
  rateLimitMap.set(identifier, data);

  const headers = new Headers({
    "X-RateLimit-Limit": limit.toString(),
    "X-RateLimit-Remaining": Math.max(0, limit - data.count).toString(),
    "X-RateLimit-Reset": new Date(data.lastReset + windowMs).toISOString(),
  });

  return { success: isAllowed, headers };
}

export function extractClientIp(req: Pick<Request, "headers">): string {
  const xForwardedFor = req.headers.get("x-forwarded-for");
  if (xForwardedFor) {
    const first = xForwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }

  const xRealIp = req.headers.get("x-real-ip")?.trim();
  if (xRealIp) return xRealIp;

  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  return "unknown";
}

export function hashRateLimitIdentifier(identifier: string): string {
  const secret =
    process.env.AUTH_SECRET ||
    process.env.NEXTAUTH_SECRET ||
    "instanpage-rate-limit-pepper";

  return crypto
    .createHmac("sha256", secret)
    .update(identifier.toLowerCase().trim())
    .digest("hex");
}

export interface PersistentRateLimitOptions {
  scope: string;
  identifier: string;
  limit: number;
  windowMs: number;
  cooldownMs?: number;
  now?: Date;
}

export interface PersistentRateLimitResult {
  success: boolean;
  reason?: "COOLDOWN" | "LIMIT_EXCEEDED";
  retryAfterSeconds: number;
  remaining: number;
  resetAt: Date;
  headers: Headers;
}

interface RateLimitRow {
  count: number;
  windowStart: Date;
  lastHitAt: Date;
  expiresAt: Date;
}

export async function checkPersistentRateLimit({
  scope,
  identifier,
  limit,
  windowMs,
  cooldownMs = 0,
  now,
}: PersistentRateLimitOptions): Promise<PersistentRateLimitResult> {
  const currentNow = now ?? new Date();
  const newExpires = new Date(currentNow.getTime() + windowMs);
  const cooldownCutoff = new Date(currentNow.getTime() - cooldownMs);
  const epoch = new Date(0);
  const hashedKey = `${scope}:${hashRateLimitIdentifier(identifier)}`;

  // Ensure a baseline row exists without clobbering concurrent active limits.
  await prisma.$executeRaw`
    INSERT INTO "AuthRateLimit" ("key", "count", "windowStart", "lastHitAt", "expiresAt")
    VALUES (${hashedKey}, 0, ${currentNow}, ${epoch}, ${epoch})
    ON CONFLICT ("key") DO NOTHING
  `;

  // Atomically acquire 1 quota slot under PostgreSQL row locking.
  const grantedRows =
    cooldownMs > 0
      ? await prisma.$queryRaw<RateLimitRow[]>`
          UPDATE "AuthRateLimit"
          SET
            "count" = CASE WHEN "expiresAt" <= ${currentNow} THEN 1 ELSE "count" + 1 END,
            "windowStart" = CASE WHEN "expiresAt" <= ${currentNow} THEN ${currentNow} ELSE "windowStart" END,
            "lastHitAt" = ${currentNow},
            "expiresAt" = CASE WHEN "expiresAt" <= ${currentNow} THEN ${newExpires} ELSE "expiresAt" END
          WHERE "key" = ${hashedKey}
            AND (
              "expiresAt" <= ${currentNow}
              OR ("count" < ${limit} AND "lastHitAt" <= ${cooldownCutoff})
            )
          RETURNING "count", "windowStart", "lastHitAt", "expiresAt"
        `
      : await prisma.$queryRaw<RateLimitRow[]>`
          UPDATE "AuthRateLimit"
          SET
            "count" = CASE WHEN "expiresAt" <= ${currentNow} THEN 1 ELSE "count" + 1 END,
            "windowStart" = CASE WHEN "expiresAt" <= ${currentNow} THEN ${currentNow} ELSE "windowStart" END,
            "lastHitAt" = ${currentNow},
            "expiresAt" = CASE WHEN "expiresAt" <= ${currentNow} THEN ${newExpires} ELSE "expiresAt" END
          WHERE "key" = ${hashedKey}
            AND ("expiresAt" <= ${currentNow} OR "count" < ${limit})
          RETURNING "count", "windowStart", "lastHitAt", "expiresAt"
        `;

  if (grantedRows.length > 0) {
    const row = grantedRows[0];
    const remaining = Math.max(0, limit - row.count);
    const resetAt = new Date(row.expiresAt);
    const headers = new Headers({
      "X-RateLimit-Limit": limit.toString(),
      "X-RateLimit-Remaining": remaining.toString(),
      "X-RateLimit-Reset": resetAt.toISOString(),
    });

    return {
      success: true,
      retryAfterSeconds: 0,
      remaining,
      resetAt,
      headers,
    };
  }

  const existing = await prisma.authRateLimit.findUnique({
    where: { key: hashedKey },
  });

  const existingCount = existing?.count ?? limit;
  const resetAt = existing?.expiresAt ? new Date(existing.expiresAt) : newExpires;
  const remaining = Math.max(0, limit - existingCount);

  const cooldownRemainingMs =
    cooldownMs > 0 && existing?.lastHitAt
      ? Math.max(0, new Date(existing.lastHitAt).getTime() + cooldownMs - currentNow.getTime())
      : 0;

  const windowRemainingMs = Math.max(0, resetAt.getTime() - currentNow.getTime());

  const reason: "COOLDOWN" | "LIMIT_EXCEEDED" =
    existingCount >= limit ? "LIMIT_EXCEEDED" : "COOLDOWN";

  const retryAfterMs =
    reason === "LIMIT_EXCEEDED"
      ? windowRemainingMs || windowMs
      : cooldownRemainingMs || cooldownMs;

  const retryAfterSeconds = Math.max(1, Math.ceil(retryAfterMs / 1000));

  const headers = new Headers({
    "X-RateLimit-Limit": limit.toString(),
    "X-RateLimit-Remaining": remaining.toString(),
    "X-RateLimit-Reset": resetAt.toISOString(),
    "Retry-After": retryAfterSeconds.toString(),
  });

  return {
    success: false,
    reason,
    retryAfterSeconds,
    remaining,
    resetAt,
    headers,
  };
}
