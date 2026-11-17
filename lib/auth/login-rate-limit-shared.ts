export const LOGIN_MAX_FAILED_ATTEMPTS = 5;
export const LOGIN_ATTEMPT_WINDOW_MS = 2 * 60 * 1000; // 2 minutes
export const LOGIN_BLOCK_DURATION_MS = 2 * 60 * 1000; // 2 minutes
export const LOGIN_RATE_LIMIT_CODE_PREFIX = "rate_limited_";

export function formatLoginRateLimitCode(retryAfterSeconds: number): string {
  const safeSeconds = Math.max(1, Math.ceil(retryAfterSeconds));
  return `${LOGIN_RATE_LIMIT_CODE_PREFIX}${safeSeconds}`;
}

export function parseLoginRateLimitCode(code?: string | null): number | null {
  if (!code || !code.startsWith(LOGIN_RATE_LIMIT_CODE_PREFIX)) {
    return null;
  }

  const rawSeconds = code.slice(LOGIN_RATE_LIMIT_CODE_PREFIX.length);
  const parsed = Number.parseInt(rawSeconds, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return Math.ceil(LOGIN_BLOCK_DURATION_MS / 1000);
  }

  return parsed;
}
