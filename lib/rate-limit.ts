import { NextResponse } from "next/server";

const rateLimitMap = new Map<string, { count: number; lastReset: number }>();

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
