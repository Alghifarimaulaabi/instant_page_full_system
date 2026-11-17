import { prisma } from "@/lib/prisma";
import { hashRateLimitIdentifier } from "@/lib/rate-limit";
import {
  LOGIN_ATTEMPT_WINDOW_MS,
  LOGIN_BLOCK_DURATION_MS,
  LOGIN_MAX_FAILED_ATTEMPTS,
} from "./login-rate-limit-shared";

export const LOGIN_RATE_LIMIT_SCOPE = "login:ip";

export interface LoginRateLimitStatus {
  blocked: boolean;
  attempts: number;
  remainingAttempts: number;
  retryAfterSeconds: number;
  resetAt: Date | null;
  headers: Headers;
}

interface LoginRateLimitRow {
  count: number;
  windowStart: Date;
  lastHitAt: Date;
  expiresAt: Date;
}

export function getLoginRateLimitKey(ip: string): string {
  return `${LOGIN_RATE_LIMIT_SCOPE}:${hashRateLimitIdentifier(ip)}`;
}

function buildLoginRateLimitHeaders(params: {
  remainingAttempts: number;
  resetAt: Date | null;
  retryAfterSeconds: number;
}): Headers {
  const headers = new Headers({
    "X-RateLimit-Limit": LOGIN_MAX_FAILED_ATTEMPTS.toString(),
    "X-RateLimit-Remaining": Math.max(0, params.remainingAttempts).toString(),
  });

  if (params.resetAt) {
    headers.set("X-RateLimit-Reset", params.resetAt.toISOString());
  }

  if (params.retryAfterSeconds > 0) {
    headers.set("Retry-After", params.retryAfterSeconds.toString());
  }

  return headers;
}

export async function checkLoginRateLimitStatus(
  ip: string,
  now?: Date
): Promise<LoginRateLimitStatus> {
  const currentNow = now ?? new Date();
  const key = getLoginRateLimitKey(ip);

  const existing = await prisma.authRateLimit.findUnique({
    where: { key },
  });

  if (!existing || new Date(existing.expiresAt) <= currentNow) {
    return {
      blocked: false,
      attempts: 0,
      remainingAttempts: LOGIN_MAX_FAILED_ATTEMPTS,
      retryAfterSeconds: 0,
      resetAt: null,
      headers: buildLoginRateLimitHeaders({
        remainingAttempts: LOGIN_MAX_FAILED_ATTEMPTS,
        resetAt: null,
        retryAfterSeconds: 0,
      }),
    };
  }

  const resetAt = new Date(existing.expiresAt);
  const attempts = existing.count;
  const blocked = attempts >= LOGIN_MAX_FAILED_ATTEMPTS;
  const remainingAttempts = Math.max(0, LOGIN_MAX_FAILED_ATTEMPTS - attempts);
  const retryAfterSeconds = blocked
    ? Math.max(1, Math.ceil((resetAt.getTime() - currentNow.getTime()) / 1000))
    : 0;

  return {
    blocked,
    attempts,
    remainingAttempts,
    retryAfterSeconds,
    resetAt,
    headers: buildLoginRateLimitHeaders({
      remainingAttempts,
      resetAt,
      retryAfterSeconds,
    }),
  };
}

export async function recordFailedLoginAttempt(
  ip: string,
  now?: Date
): Promise<LoginRateLimitStatus> {
  const currentNow = now ?? new Date();
  const key = getLoginRateLimitKey(ip);
  const epoch = new Date(0);
  const attemptWindowExpires = new Date(currentNow.getTime() + LOGIN_ATTEMPT_WINDOW_MS);
  const blockExpires = new Date(currentNow.getTime() + LOGIN_BLOCK_DURATION_MS);

  await prisma.$executeRaw`
    INSERT INTO "AuthRateLimit" ("key", "count", "windowStart", "lastHitAt", "expiresAt")
    VALUES (${key}, 0, ${currentNow}, ${epoch}, ${epoch})
    ON CONFLICT ("key") DO NOTHING
  `;

  const updatedRows = await prisma.$queryRaw<LoginRateLimitRow[]>`
    UPDATE "AuthRateLimit"
    SET
      "count" = CASE
        WHEN "expiresAt" <= ${currentNow} THEN 1
        WHEN "count" < ${LOGIN_MAX_FAILED_ATTEMPTS} THEN "count" + 1
        ELSE "count"
      END,
      "windowStart" = CASE
        WHEN "expiresAt" <= ${currentNow} THEN ${currentNow}
        ELSE "windowStart"
      END,
      "lastHitAt" = ${currentNow},
      "expiresAt" = CASE
        WHEN "expiresAt" <= ${currentNow} THEN ${
          LOGIN_MAX_FAILED_ATTEMPTS <= 1 ? blockExpires : attemptWindowExpires
        }
        WHEN "count" < ${LOGIN_MAX_FAILED_ATTEMPTS}
          AND "count" + 1 >= ${LOGIN_MAX_FAILED_ATTEMPTS} THEN ${blockExpires}
        ELSE "expiresAt"
      END
    WHERE "key" = ${key}
    RETURNING "count", "windowStart", "lastHitAt", "expiresAt"
  `;

  const row = updatedRows[0];
  if (!row) {
    return checkLoginRateLimitStatus(ip, currentNow);
  }

  const resetAt = new Date(row.expiresAt);
  const attempts = row.count;
  const blocked = attempts >= LOGIN_MAX_FAILED_ATTEMPTS && resetAt > currentNow;
  const remainingAttempts = Math.max(0, LOGIN_MAX_FAILED_ATTEMPTS - attempts);
  const retryAfterSeconds = blocked
    ? Math.max(1, Math.ceil((resetAt.getTime() - currentNow.getTime()) / 1000))
    : 0;

  return {
    blocked,
    attempts,
    remainingAttempts,
    retryAfterSeconds,
    resetAt,
    headers: buildLoginRateLimitHeaders({
      remainingAttempts,
      resetAt,
      retryAfterSeconds,
    }),
  };
}

export async function clearLoginAttempts(ip: string): Promise<void> {
  const key = getLoginRateLimitKey(ip);
  await prisma.authRateLimit.deleteMany({
    where: { key },
  });
}
